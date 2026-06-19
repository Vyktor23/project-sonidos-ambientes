import { ref, computed } from 'vue'
import {
  NOISE_CATEGORY_ID,
  getCategory,
  getTrack,
  isNoiseTrack,
  pickNextTrackId,
  pickInitialTrackId,
} from '@/types/sound'
import type { ActiveSound } from '@/types/sound'
import { crossfadeNoise, startNoise, stopNoise, setNoiseVolume } from '@/composables/useWhiteNoise'
import type { NoiseType } from '@/composables/useWhiteNoise'

const CROSSFADE_MS = 1600
const NOISE_ROTATE_MIN_MS = 4 * 60 * 1000
const NOISE_ROTATE_MAX_MS = 7 * 60 * 1000

const masterVolume = ref(0.7)
const activeSounds = ref<ActiveSound[]>([])

const audioElements = new Map<string, HTMLAudioElement>()
const endedHandlers = new Map<string, () => void>()
const crossfading = new Set<string>()
const noiseRotateTimers = new Map<string, ReturnType<typeof setTimeout>>()

let activeNoiseCategory: string | null = null

function audioKey(categoryId: string, trackId: string): string {
  return `${categoryId}::${trackId}`
}

function getAudio(src: string, key: string): HTMLAudioElement {
  let audio = audioElements.get(key)
  if (!audio) {
    audio = new Audio(src)
    audio.preload = 'auto'
    audio.loop = false
    audioElements.set(key, audio)
  }
  return audio
}

function effectiveVolume(volume: number): number {
  return Math.min(1, volume * masterVolume.value)
}

function applyVolume(sound: ActiveSound): void {
  const vol = effectiveVolume(sound.volume)
  const track = getTrack(sound.categoryId, sound.trackId)
  if (!track) return

  if (sound.categoryId === activeNoiseCategory && isNoiseTrack(track)) {
    setNoiseVolume(vol)
    return
  }

  const audio = audioElements.get(audioKey(sound.categoryId, sound.trackId))
  if (audio) audio.volume = vol
}

function syncAllVolumes(): void {
  activeSounds.value.forEach(applyVolume)
}

function getSoundState(categoryId: string): ActiveSound | undefined {
  return activeSounds.value.find((s) => s.categoryId === categoryId)
}

function upsertSound(categoryId: string, patch: Partial<ActiveSound> & { trackId: string }): void {
  const existing = getSoundState(categoryId)
  if (existing) {
    Object.assign(existing, patch)
    return
  }
  activeSounds.value.push({
    categoryId,
    trackId: patch.trackId,
    volume: patch.volume ?? 0.65,
    playing: patch.playing ?? false,
  })
}

function detachEndedHandler(categoryId: string, trackId: string): void {
  const key = audioKey(categoryId, trackId)
  const audio = audioElements.get(key)
  const handler = endedHandlers.get(key)
  if (audio && handler) {
    audio.removeEventListener('ended', handler)
    endedHandlers.delete(key)
  }
}

function attachEndedHandler(categoryId: string, trackId: string, audio: HTMLAudioElement): void {
  detachEndedHandler(categoryId, trackId)
  const handler = () => {
    void handleTrackEnded(categoryId)
  }
  audio.addEventListener('ended', handler)
  endedHandlers.set(audioKey(categoryId, trackId), handler)
}

function clearNoiseRotationTimer(categoryId: string): void {
  const timer = noiseRotateTimers.get(categoryId)
  if (timer) {
    clearTimeout(timer)
    noiseRotateTimers.delete(categoryId)
  }
}

function scheduleNoiseRotation(categoryId: string): void {
  clearNoiseRotationTimer(categoryId)
  const delay =
    NOISE_ROTATE_MIN_MS + Math.random() * (NOISE_ROTATE_MAX_MS - NOISE_ROTATE_MIN_MS)
  noiseRotateTimers.set(
    categoryId,
    setTimeout(() => {
      void rotateNoiseTrack(categoryId)
    }, delay)
  )
}

async function rotateNoiseTrack(categoryId: string): Promise<void> {
  const state = getSoundState(categoryId)
  if (!state?.playing || categoryId !== activeNoiseCategory || crossfading.has(categoryId)) {
    return
  }

  const nextId = pickNextTrackId(categoryId, state.trackId)
  const track = getTrack(categoryId, nextId)
  if (!track?.noiseType) return

  crossfading.add(categoryId)
  try {
    await crossfadeNoise(track.noiseType, effectiveVolume(state.volume), CROSSFADE_MS)
    state.trackId = nextId
  } finally {
    crossfading.delete(categoryId)
  }

  if (getSoundState(categoryId)?.playing) {
    scheduleNoiseRotation(categoryId)
  }
}

async function crossfadeFile(
  categoryId: string,
  fromTrackId: string,
  toTrackId: string,
  volume: number
): Promise<void> {
  const track = getTrack(categoryId, toTrackId)
  if (!track?.src) return

  const targetVol = effectiveVolume(volume)
  const oldAudio = audioElements.get(audioKey(categoryId, fromTrackId))
  const newAudio = getAudio(track.src, audioKey(categoryId, toTrackId))

  detachEndedHandler(categoryId, fromTrackId)
  newAudio.volume = 0
  newAudio.currentTime = 0
  await newAudio.play()
  attachEndedHandler(categoryId, toTrackId, newAudio)

  await new Promise<void>((resolve) => {
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / CROSSFADE_MS)
      const ease = t * t * (3 - 2 * t)
      if (oldAudio) oldAudio.volume = targetVol * (1 - ease)
      newAudio.volume = targetVol * ease
      if (t < 1) requestAnimationFrame(step)
      else {
        oldAudio?.pause()
        resolve()
      }
    }
    requestAnimationFrame(step)
  })

  upsertSound(categoryId, { trackId: toTrackId, volume, playing: true })
}

async function handleTrackEnded(categoryId: string): Promise<void> {
  const state = getSoundState(categoryId)
  if (!state?.playing || crossfading.has(categoryId)) return

  const category = getCategory(categoryId)
  const fileTracks = category?.tracks.filter((t) => t.src) ?? []
  if (fileTracks.length <= 1) {
    const audio = audioElements.get(audioKey(categoryId, state.trackId))
    if (audio) {
      audio.currentTime = 0
      void audio.play()
    }
    return
  }

  const nextId = pickNextTrackId(categoryId, state.trackId)
  crossfading.add(categoryId)
  try {
    await crossfadeFile(categoryId, state.trackId, nextId, state.volume)
  } catch (error) {
    console.error('Error al cambiar ambiente:', error)
    const failed = getSoundState(categoryId)
    if (failed) {
      detachEndedHandler(categoryId, failed.trackId)
      audioElements.get(audioKey(categoryId, failed.trackId))?.pause()
      failed.playing = false
    }
  } finally {
    crossfading.delete(categoryId)
  }
}

export function useSounds() {
  const playingCount = computed(
    () => activeSounds.value.filter((s) => s.playing).length
  )

  const activeCategories = computed(() =>
    activeSounds.value.filter((s) => s.playing).map((s) => s.categoryId)
  )

  const activeMix = computed(() =>
    activeSounds.value
      .filter((s) => s.playing)
      .map((s) => {
        const category = getCategory(s.categoryId)
        return {
          categoryId: s.categoryId,
          categoryName: category?.name ?? s.categoryId,
        }
      })
  )

  function isPlaying(categoryId: string): boolean {
    return getSoundState(categoryId)?.playing ?? false
  }

  function getVolume(categoryId: string): number {
    return getSoundState(categoryId)?.volume ?? 0.65
  }

  async function playFile(
    categoryId: string,
    trackId: string,
    src: string,
    volume: number
  ): Promise<void> {
    const audio = getAudio(src, audioKey(categoryId, trackId))
    applyVolume({ categoryId, trackId, volume, playing: true })
    if (audio.error) audio.load()
    audio.currentTime = 0
    attachEndedHandler(categoryId, trackId, audio)
    await audio.play()
    upsertSound(categoryId, { trackId, volume, playing: true })
  }

  async function playNoise(
    categoryId: string,
    trackId: string,
    noiseType: NoiseType,
    volume: number
  ): Promise<void> {
    await startNoise(noiseType, effectiveVolume(volume))
    activeNoiseCategory = categoryId
    upsertSound(categoryId, { trackId, volume, playing: true })
    scheduleNoiseRotation(categoryId)
  }

  function stopCategory(categoryId: string): void {
    const state = getSoundState(categoryId)
    if (!state) return

    clearNoiseRotationTimer(categoryId)

    if (categoryId === activeNoiseCategory) {
      stopNoise()
      activeNoiseCategory = null
    } else {
      detachEndedHandler(categoryId, state.trackId)
      audioElements.get(audioKey(categoryId, state.trackId))?.pause()
    }

    state.playing = false
  }

  async function toggleSound(categoryId: string): Promise<void> {
    const category = getCategory(categoryId)
    if (!category) return

    const existing = getSoundState(categoryId)
    const volume = existing?.volume ?? 0.65

    if (existing?.playing) {
      stopCategory(categoryId)
      return
    }

    const trackId = pickInitialTrackId(categoryId)
    const track = getTrack(categoryId, trackId)
    if (!track) return

    if (isNoiseTrack(track) && track.noiseType) {
      await playNoise(categoryId, trackId, track.noiseType, volume)
      return
    }

    if (track.src) {
      await playFile(categoryId, trackId, track.src, volume)
    }
  }

  function setSoundVolume(categoryId: string, volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume))
    const existing = getSoundState(categoryId)

    if (existing) {
      existing.volume = clamped
      applyVolume(existing)
      return
    }

    activeSounds.value.push({
      categoryId,
      trackId: pickInitialTrackId(categoryId),
      volume: clamped,
      playing: false,
    })
  }

  function setMasterVolume(volume: number): void {
    masterVolume.value = Math.max(0, Math.min(1, volume))
    syncAllVolumes()
  }

  function stopAll(): void {
    noiseRotateTimers.forEach((_, id) => clearNoiseRotationTimer(id))
    stopNoise()
    activeNoiseCategory = null
    activeSounds.value.forEach((sound) => {
      if (sound.categoryId !== NOISE_CATEGORY_ID) {
        detachEndedHandler(sound.categoryId, sound.trackId)
        audioElements.get(audioKey(sound.categoryId, sound.trackId))?.pause()
      }
      sound.playing = false
    })
  }

  return {
    masterVolume,
    playingCount,
    activeCategories,
    activeMix,
    isPlaying,
    getVolume,
    toggleSound,
    setSoundVolume,
    setMasterVolume,
    stopAll,
  }
}

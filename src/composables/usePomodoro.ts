import { ref, computed, onUnmounted, watch } from 'vue'
import { POMODORO_PRESETS, type PomodoroMode } from '@/types/sound'

const mode = ref<PomodoroMode>('focus')
const secondsLeft = ref(POMODORO_PRESETS.focus.minutes * 60)
const isRunning = ref(false)
const completedSessions = ref(0)

let intervalId: ReturnType<typeof setInterval> | null = null
let audioContext: AudioContext | null = null

function playChime(): void {
  try {
    if (!audioContext) audioContext = new AudioContext()
    const ctx = audioContext
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = mode.value === 'focus' ? 523.25 : 392
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    osc.start()
    osc.stop(ctx.currentTime + 0.8)
  } catch {
    // Audio no disponible
  }
}

function clearTimer(): void {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

function resetSeconds(): void {
  secondsLeft.value = POMODORO_PRESETS[mode.value].minutes * 60
}

function advanceMode(): void {
  if (mode.value === 'focus') {
    completedSessions.value += 1
    mode.value = completedSessions.value % 4 === 0 ? 'longBreak' : 'shortBreak'
  } else {
    mode.value = 'focus'
  }
  resetSeconds()
  playChime()
}

export function usePomodoro() {
  const progress = computed(() => {
    const total = POMODORO_PRESETS[mode.value].minutes * 60
    return ((total - secondsLeft.value) / total) * 100
  })

  const formattedTime = computed(() => {
    const m = Math.floor(secondsLeft.value / 60)
    const s = secondsLeft.value % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  })

  const modeLabel = computed(() => POMODORO_PRESETS[mode.value].label)

  function start(): void {
    if (isRunning.value) return
    isRunning.value = true
    intervalId = setInterval(() => {
      if (secondsLeft.value <= 1) {
        advanceMode()
        return
      }
      secondsLeft.value -= 1
    }, 1000)
  }

  function pause(): void {
    isRunning.value = false
    clearTimer()
  }

  function toggle(): void {
    if (isRunning.value) pause()
    else start()
  }

  function reset(): void {
    pause()
    resetSeconds()
  }

  function setMode(next: PomodoroMode): void {
    pause()
    mode.value = next
    resetSeconds()
  }

  watch(mode, () => {
    if (!isRunning.value) resetSeconds()
  })

  onUnmounted(() => {
    clearTimer()
    audioContext?.close()
  })

  return {
    mode,
    secondsLeft,
    isRunning,
    completedSessions,
    progress,
    formattedTime,
    modeLabel,
    start,
    pause,
    toggle,
    reset,
    setMode,
  }
}

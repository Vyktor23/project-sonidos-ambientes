import type { Component } from 'vue'
import {
  CloudRain,
  Trees,
  Waves,
  Flame,
  Wind,
  Moon,
  Coffee,
  Radio,
} from 'lucide-vue-next'
import type { NoiseType } from '@/composables/useWhiteNoise'

export interface SoundTrack {
  id: string
  src: string | null
  noiseType?: NoiseType
  durationSec: number
}

export interface SoundCategory {
  id: string
  name: string
  description: string
  icon: Component
  accent: string
  ring: string
  iconBg: string
  tracks: SoundTrack[]
}

export interface ActiveSound {
  categoryId: string
  trackId: string
  volume: number
  playing: boolean
}

export type PomodoroMode = 'focus' | 'shortBreak' | 'longBreak'

export const NOISE_CATEGORY_ID = 'noise'

const mk = (id: number) => `/sounds/mixkit/${id}.mp3`

export const SOUND_CATEGORIES: SoundCategory[] = [
  {
    id: 'rain',
    name: 'Lluvia',
    description: 'Gotas constantes para concentrarte sin distracciones',
    icon: CloudRain,
    accent: 'from-sky-500/25 via-blue-500/10 to-indigo-500/5',
    ring: 'ring-sky-400/40',
    iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
    tracks: [
      { id: '1247', src: mk(1247), durationSec: 335 },
      { id: '1262', src: mk(1262), durationSec: 129 },
      { id: '1265', src: mk(1265), durationSec: 113 },
      { id: '2474', src: mk(2474), durationSec: 72 },
    ],
  },
  {
    id: 'forest',
    name: 'Bosque',
    description: 'Aves y vida natural en un ambiente sereno',
    icon: Trees,
    accent: 'from-emerald-500/25 via-green-500/10 to-teal-500/5',
    ring: 'ring-emerald-400/40',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
    tracks: [
      { id: '2472', src: mk(2472), durationSec: 209 },
      { id: '1213', src: mk(1213), durationSec: 161 },
      { id: '1210', src: mk(1210), durationSec: 151 },
      { id: '2456', src: mk(2456), durationSec: 121 },
    ],
  },
  {
    id: 'ocean',
    name: 'Océano',
    description: 'Olas amplias que envuelven tu espacio de enfoque',
    icon: Waves,
    accent: 'from-cyan-500/25 via-teal-500/10 to-blue-500/5',
    ring: 'ring-cyan-400/40',
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300',
    tracks: [
      { id: '1206', src: mk(1206), durationSec: 120 },
      { id: '1208', src: mk(1208), durationSec: 77 },
      { id: '1194', src: mk(1194), durationSec: 70 },
    ],
  },
  {
    id: 'fire',
    name: 'Fogata',
    description: 'Crepitar cálido para sesiones tranquilas',
    icon: Flame,
    accent: 'from-orange-500/25 via-amber-500/10 to-red-500/5',
    ring: 'ring-orange-400/40',
    iconBg: 'bg-orange-500/15 text-orange-600 dark:text-orange-300',
    tracks: [
      { id: '1736', src: mk(1736), durationSec: 30 },
      { id: '1330', src: mk(1330), durationSec: 24 },
      { id: '1329', src: mk(1329), durationSec: 14 },
    ],
  },
  {
    id: 'wind',
    name: 'Viento',
    description: 'Aire amplio que acompaña sin interrumpir',
    icon: Wind,
    accent: 'from-slate-400/25 via-slate-500/10 to-zinc-500/5',
    ring: 'ring-slate-400/40',
    iconBg: 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
    tracks: [
      { id: '1153', src: mk(1153), durationSec: 130 },
      { id: '1216', src: mk(1216), durationSec: 95 },
      { id: '2658', src: mk(2658), durationSec: 61 },
    ],
  },
  {
    id: 'night',
    name: 'Noche',
    description: 'Calma nocturna con grillos y silencio profundo',
    icon: Moon,
    accent: 'from-indigo-500/25 via-violet-500/10 to-purple-500/5',
    ring: 'ring-indigo-400/40',
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300',
    tracks: [
      { id: '1783', src: mk(1783), durationSec: 148 },
      { id: '1227', src: mk(1227), durationSec: 126 },
      { id: '2475', src: mk(2475), durationSec: 90 },
      { id: '2414', src: mk(2414), durationSec: 84 },
    ],
  },
  {
    id: 'cafe',
    name: 'Café',
    description: 'Murmullo suave de un espacio con vida',
    icon: Coffee,
    accent: 'from-amber-600/25 via-yellow-600/10 to-orange-500/5',
    ring: 'ring-amber-400/40',
    iconBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    tracks: [
      { id: '444', src: mk(444), durationSec: 120 },
      { id: '2930', src: mk(2930), durationSec: 67 },
      { id: '2264', src: mk(2264), durationSec: 60 },
    ],
  },
  {
    id: NOISE_CATEGORY_ID,
    name: 'Ruido',
    description: 'Fondo neutro generado para concentración profunda',
    icon: Radio,
    accent: 'from-zinc-400/25 via-zinc-500/10 to-stone-500/5',
    ring: 'ring-zinc-400/40',
    iconBg: 'bg-zinc-500/15 text-zinc-600 dark:text-zinc-300',
    tracks: [
      { id: 'white', src: null, noiseType: 'white', durationSec: 300 },
      { id: 'pink', src: null, noiseType: 'pink', durationSec: 300 },
      { id: 'brown', src: null, noiseType: 'brown', durationSec: 300 },
    ],
  },
]

export function getCategory(categoryId: string): SoundCategory | undefined {
  return SOUND_CATEGORIES.find((c) => c.id === categoryId)
}

export function getTrack(categoryId: string, trackId: string): SoundTrack | undefined {
  return getCategory(categoryId)?.tracks.find((t) => t.id === trackId)
}

export function isNoiseTrack(track: SoundTrack): boolean {
  return track.noiseType !== undefined
}

const MIN_LONG_SEC = 90

/** Elige otra pista de la categoría, priorizando clips largos. */
export function pickNextTrackId(categoryId: string, currentTrackId: string): string {
  const category = getCategory(categoryId)
  if (!category) return currentTrackId

  const withSrc = category.tracks.filter((t) => t.src || t.noiseType)
  if (withSrc.length <= 1) return currentTrackId

  const longPool = withSrc.filter((t) => t.durationSec >= MIN_LONG_SEC)
  const pool = longPool.length >= 2 ? longPool : withSrc
  const others = pool.filter((t) => t.id !== currentTrackId)
  if (others.length === 0) return currentTrackId

  return others[Math.floor(Math.random() * others.length)].id
}

export function pickInitialTrackId(categoryId: string): string {
  const category = getCategory(categoryId)
  if (!category?.tracks.length) return ''

  const longPool = category.tracks.filter((t) => t.durationSec >= MIN_LONG_SEC)
  const pool = longPool.length > 0 ? longPool : category.tracks
  return pool[Math.floor(Math.random() * pool.length)].id
}

export const POMODORO_PRESETS: Record<PomodoroMode, { label: string; minutes: number }> = {
  focus: { label: 'Enfoque', minutes: 25 },
  shortBreak: { label: 'Descanso', minutes: 5 },
  longBreak: { label: 'Pausa larga', minutes: 15 },
}

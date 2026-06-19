export type NoiseType = 'white' | 'pink' | 'brown'

let audioContext: AudioContext | null = null
let noiseNode: AudioBufferSourceNode | null = null
let gainNode: GainNode | null = null
let currentType: NoiseType | null = null

function getContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext()
  }
  return audioContext
}

function createWhiteNoise(data: Float32Array): void {
  for (let i = 0; i < data.length; i += 1) {
    data[i] = Math.random() * 2 - 1
  }
}

function createPinkNoise(data: Float32Array): void {
  let b0 = 0
  let b1 = 0
  let b2 = 0
  let b3 = 0
  let b4 = 0
  let b5 = 0
  let b6 = 0

  for (let i = 0; i < data.length; i += 1) {
    const white = Math.random() * 2 - 1
    b0 = 0.99886 * b0 + white * 0.0555179
    b1 = 0.99332 * b1 + white * 0.0750759
    b2 = 0.969 * b2 + white * 0.153852
    b3 = 0.8665 * b3 + white * 0.3104856
    b4 = 0.55 * b4 + white * 0.5329522
    b5 = -0.7616 * b5 - white * 0.016898
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
    b6 = white * 0.115926
  }
}

function createBrownNoise(data: Float32Array): void {
  let last = 0
  for (let i = 0; i < data.length; i += 1) {
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    data[i] = last * 3.5
  }
}

function createNoiseBuffer(ctx: AudioContext, type: NoiseType): AudioBuffer {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const data = buffer.getChannelData(0)

  if (type === 'white') createWhiteNoise(data)
  else if (type === 'pink') createPinkNoise(data)
  else createBrownNoise(data)

  return buffer
}

export async function crossfadeNoise(
  type: NoiseType,
  volume: number,
  durationMs = 1200
): Promise<void> {
  const ctx = getContext()
  if (ctx.state === 'suspended') {
    await ctx.resume()
  }

  if (!noiseNode || currentType !== type) {
    if (!noiseNode) {
      await startNoise(type, volume)
      return
    }

    const oldNode = noiseNode
    const oldGain = gainNode

    const buffer = createNoiseBuffer(ctx, type)
    const newNode = ctx.createBufferSource()
    newNode.buffer = buffer
    newNode.loop = true

    const newGain = ctx.createGain()
    newGain.gain.value = 0
    newNode.connect(newGain)
    newGain.connect(ctx.destination)
    newNode.start()

    const now = ctx.currentTime
    const fadeSec = durationMs / 1000
    oldGain?.gain.cancelScheduledValues(now)
    oldGain?.gain.setValueAtTime(oldGain.gain.value, now)
    oldGain?.gain.linearRampToValueAtTime(0, now + fadeSec)
    newGain.gain.linearRampToValueAtTime(volume, now + fadeSec)

    window.setTimeout(() => {
      try {
        oldNode.stop()
      } catch {
        // ya detenido
      }
      oldNode.disconnect()
      oldGain?.disconnect()
    }, durationMs + 80)

    noiseNode = newNode
    gainNode = newGain
    currentType = type
    return
  }

  if (gainNode) gainNode.gain.value = volume
}

export async function startNoise(type: NoiseType, volume: number): Promise<void> {
  const ctx = getContext()
  if (ctx.state === 'suspended') {
    await ctx.resume()
  }

  if (noiseNode && currentType === type) {
    if (gainNode) gainNode.gain.value = volume
    return
  }

  stopNoise()

  const buffer = createNoiseBuffer(ctx, type)
  noiseNode = ctx.createBufferSource()
  noiseNode.buffer = buffer
  noiseNode.loop = true

  gainNode = ctx.createGain()
  gainNode.gain.value = volume

  noiseNode.connect(gainNode)
  gainNode.connect(ctx.destination)
  noiseNode.start()
  currentType = type
}

export function stopNoise(): void {
  if (noiseNode) {
    noiseNode.stop()
    noiseNode.disconnect()
    noiseNode = null
  }
  if (gainNode) {
    gainNode.disconnect()
    gainNode = null
  }
  currentType = null
}

export function setNoiseVolume(volume: number): void {
  if (gainNode) {
    gainNode.gain.value = volume
  }
}

export function isNoisePlaying(): boolean {
  return noiseNode !== null
}

export function getNoiseType(): NoiseType | null {
  return currentType
}

// Compatibilidad con API anterior
export const startWhiteNoise = (volume: number) => startNoise('white', volume)
export const stopWhiteNoise = stopNoise
export const setWhiteNoiseVolume = setNoiseVolume
export const isWhiteNoisePlaying = isNoisePlaying

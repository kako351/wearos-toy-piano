#!/usr/bin/env node
/**
 * Generate placeholder WAV files for 12 notes × 2 timbres (toy / piano).
 * Piano: sine wave with exponential decay + harmonics (sounds like a soft piano).
 * Toy:   higher octave, softer square-ish wave (toy piano feel).
 */

const fs = require('fs')
const path = require('path')

const SAMPLE_RATE = 44100
const DURATION = 0.7 // seconds
const AMPLITUDE = 0.7 // max amplitude (0..1)

// Equal temperament frequencies – 4th octave
const FREQUENCIES = {
  C: 261.63,
  Cs: 277.18,
  D: 293.66,
  Ds: 311.13,
  E: 329.63,
  F: 349.23,
  Fs: 369.99,
  G: 392.0,
  Gs: 415.3,
  A: 440.0,
  As: 466.16,
  B: 493.88,
}

/** Write a mono 16-bit PCM WAV file */
function writeWav(filePath, samples) {
  const numSamples = samples.length
  const dataBytes = numSamples * 2 // 16-bit = 2 bytes/sample
  const buf = Buffer.alloc(44 + dataBytes)

  // RIFF chunk
  buf.write('RIFF', 0)
  buf.writeUInt32LE(36 + dataBytes, 4)
  buf.write('WAVE', 8)

  // fmt sub-chunk
  buf.write('fmt ', 12)
  buf.writeUInt32LE(16, 16)       // chunk size
  buf.writeUInt16LE(1, 20)        // PCM format
  buf.writeUInt16LE(1, 22)        // mono
  buf.writeUInt32LE(SAMPLE_RATE, 24)
  buf.writeUInt32LE(SAMPLE_RATE * 2, 28) // byte rate
  buf.writeUInt16LE(2, 32)        // block align
  buf.writeUInt16LE(16, 34)       // bits per sample

  // data sub-chunk
  buf.write('data', 36)
  buf.writeUInt32LE(dataBytes, 40)

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]))
    buf.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2)
  }

  fs.writeFileSync(filePath, buf)
}

/** Piano timbre: sine + harmonics, exponential decay */
function generatePiano(freq) {
  const n = Math.floor(SAMPLE_RATE * DURATION)
  const samples = new Float32Array(n)
  const decayRate = 4.0 // higher = faster decay

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE
    const env = Math.exp(-decayRate * t)
    // Fundamental + 2nd + 3rd harmonics
    let v = Math.sin(2 * Math.PI * freq * t)
    v += 0.4 * Math.sin(2 * Math.PI * freq * 2 * t)
    v += 0.15 * Math.sin(2 * Math.PI * freq * 3 * t)
    v += 0.05 * Math.sin(2 * Math.PI * freq * 4 * t)
    // Normalize harmonic sum to ~1.0 then apply amplitude & envelope
    samples[i] = (v / 1.6) * AMPLITUDE * env
  }
  return samples
}

/** Toy timbre: one octave up, soft square wave, sharper attack decay */
function generateToy(freq) {
  const n = Math.floor(SAMPLE_RATE * DURATION)
  const samples = new Float32Array(n)
  const toyFreq = freq * 2 // one octave higher
  const decayRate = 6.0

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE
    const env = Math.exp(-decayRate * t)
    // Soft square: blend sine + 3rd harmonic (approximate square via Fourier)
    let v = Math.sin(2 * Math.PI * toyFreq * t)
    v += (1 / 3) * Math.sin(2 * Math.PI * toyFreq * 3 * t)
    v += (1 / 5) * Math.sin(2 * Math.PI * toyFreq * 5 * t)
    samples[i] = (v / 1.53) * AMPLITUDE * env
  }
  return samples
}

// Output directories
const BASE = path.join(
  __dirname,
  '..',
  'android',
  'app',
  'src',
  'main',
  'assets',
  'sounds',
)
const toyDir = path.join(BASE, 'toy')
const pianoDir = path.join(BASE, 'piano')
fs.mkdirSync(toyDir, {recursive: true})
fs.mkdirSync(pianoDir, {recursive: true})

for (const [note, freq] of Object.entries(FREQUENCIES)) {
  const pianoSamples = generatePiano(freq)
  const toySamples = generateToy(freq)

  writeWav(path.join(pianoDir, `${note}.wav`), pianoSamples)
  writeWav(path.join(toyDir, `${note}.wav`), toySamples)

  console.log(`✓ ${note.padEnd(2)} piano=${freq.toFixed(2)}Hz  toy=${(freq * 2).toFixed(2)}Hz`)
}

console.log('\nSound generation complete!')
console.log(`Output: ${BASE}`)

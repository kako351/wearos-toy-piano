import Sound from 'react-native-sound'
import {SoundEngine} from './SoundEngine'
import {NoteId, SoundType} from '../../features/piano/pianoTypes'

Sound.setCategory('Playback')

const NOTE_IDS: NoteId[] = ['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B']

type SoundCache = Map<string, Sound>

export class RNSoundEngine implements SoundEngine {
  private cache: SoundCache = new Map()
  private currentSound: Sound | null = null
  private stopTimer: ReturnType<typeof setTimeout> | null = null

  private cacheKey(soundType: SoundType, noteId: NoteId): string {
    return `${soundType}/${noteId}`
  }

  async preload(soundType: SoundType): Promise<void> {
    await Promise.all(
      NOTE_IDS.map(
        noteId =>
          new Promise<void>(resolve => {
            const key = this.cacheKey(soundType, noteId)
            const sound = new Sound(
              `${noteId}.wav`,
              `asset:/sounds/${soundType}`,
              error => {
                if (error) {
                  console.warn(`[SoundEngine] Failed to load: ${key}`, error)
                } else {
                  this.cache.set(key, sound)
                }
                resolve()
              },
            )
          }),
      ),
    )
  }

  play(soundType: SoundType, noteId: NoteId, durationMs: number): void {
    this.stopAll()

    const key = this.cacheKey(soundType, noteId)
    const sound = this.cache.get(key)
    if (!sound) {
      console.warn(`[SoundEngine] Not loaded: ${key}`)
      return
    }

    sound.setCurrentTime(0)
    sound.play(success => {
      if (!success) {
        console.warn(`[SoundEngine] Playback failed: ${key}`)
      }
    })

    this.currentSound = sound
    this.stopTimer = setTimeout(() => {
      if (this.currentSound === sound) {
        sound.pause()
        this.currentSound = null
      }
    }, durationMs)
  }

  stopAll(): void {
    if (this.stopTimer) {
      clearTimeout(this.stopTimer)
      this.stopTimer = null
    }
    if (this.currentSound) {
      this.currentSound.pause()
      this.currentSound = null
    }
  }
}

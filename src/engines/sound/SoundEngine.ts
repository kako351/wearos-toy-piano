import { NoteId, SoundType } from '../../features/piano/pianoTypes';

export interface SoundEngine {
  preload(soundType: SoundType): Promise<void>;
  play(soundType: SoundType, noteId: NoteId, durationMs: number): void;
  stopAll(): void;
}

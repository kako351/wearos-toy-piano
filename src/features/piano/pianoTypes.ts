export type NoteId = 'C' | 'Cs' | 'D' | 'Ds' | 'E' | 'F' | 'Fs' | 'G' | 'Gs' | 'A' | 'As' | 'B';

export type SoundType = 'toy' | 'piano';

export interface Note {
  id: NoteId;
  isSharp: boolean;
  label: string;
}

export const NOTES: Note[] = [
  { id: 'C', isSharp: false, label: 'C' },
  { id: 'Cs', isSharp: true, label: 'C#' },
  { id: 'D', isSharp: false, label: 'D' },
  { id: 'Ds', isSharp: true, label: 'D#' },
  { id: 'E', isSharp: false, label: 'E' },
  { id: 'F', isSharp: false, label: 'F' },
  { id: 'Fs', isSharp: true, label: 'F#' },
  { id: 'G', isSharp: false, label: 'G' },
  { id: 'Gs', isSharp: true, label: 'G#' },
  { id: 'A', isSharp: false, label: 'A' },
  { id: 'As', isSharp: true, label: 'A#' },
  { id: 'B', isSharp: false, label: 'B' },
];

export const WHITE_NOTES = NOTES.filter(n => !n.isSharp);
export const BLACK_NOTES = NOTES.filter(n => n.isSharp);

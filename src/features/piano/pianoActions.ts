import { NoteId } from './pianoTypes';

export const ActionTypes = {
  ToggleSound: 'ToggleSound',
  PressKey: 'PressKey',
  ReleaseKey: 'ReleaseKey',
} as const;

export type Action =
  | { type: typeof ActionTypes.ToggleSound }
  | { type: typeof ActionTypes.PressKey; noteId: NoteId }
  | { type: typeof ActionTypes.ReleaseKey };

import { NoteId, SoundType } from './pianoTypes';
import { Action, ActionTypes } from './pianoActions';

export interface PianoState {
  soundType: SoundType;
  pressedKey: NoteId | null;
}

export const initialState: PianoState = {
  soundType: 'toy',
  pressedKey: null,
};

function assertNever(x: never): never {
  throw new Error('Unexpected action: ' + JSON.stringify(x));
}

export function pianoReducer(state: PianoState, action: Action): PianoState {
  switch (action.type) {
    case ActionTypes.ToggleSound:
      return {
        ...state,
        soundType: state.soundType === 'toy' ? 'piano' : 'toy',
      };
    case ActionTypes.PressKey:
      return {
        ...state,
        pressedKey: action.noteId,
      };
    case ActionTypes.ReleaseKey:
      return {
        ...state,
        pressedKey: null,
      };
    default:
      return assertNever(action);
  }
}

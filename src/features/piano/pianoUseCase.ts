import { useReducer, useCallback, useEffect, useRef } from 'react';
import { pianoReducer, initialState } from './pianoReducer';
import { ActionTypes } from './pianoActions';
import { NoteId } from './pianoTypes';
import { SoundEngine } from '../../engines/sound/SoundEngine';

const DURATION_MS = 700;

export function usePiano(engine: SoundEngine) {
  const [state, dispatch] = useReducer(pianoReducer, initialState);
  const soundTypeRef = useRef(state.soundType);

  useEffect(() => {
    soundTypeRef.current = state.soundType;
  }, [state.soundType]);

  useEffect(() => {
    engine.preload('toy');
    engine.preload('piano');
    return () => {
      engine.stopAll();
    };
  }, [engine]);

  const pressKey = useCallback(
    (noteId: NoteId) => {
      dispatch({ type: ActionTypes.PressKey, noteId });
      engine.play(soundTypeRef.current, noteId, DURATION_MS);
      setTimeout(() => {
        dispatch({ type: ActionTypes.ReleaseKey });
      }, DURATION_MS);
    },
    [engine],
  );

  const toggleSound = useCallback(() => {
    dispatch({ type: ActionTypes.ToggleSound });
  }, []);

  return { state, pressKey, toggleSound };
}

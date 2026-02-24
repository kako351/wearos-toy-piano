import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Key, WHITE_KEY_WIDTH, WHITE_KEY_HEIGHT, BLACK_KEY_WIDTH, BLACK_KEY_HEIGHT } from './Key';
import { NOTES, NoteId, Note } from '../pianoTypes';

// White key index for each note (used to compute black key x positions)
const WHITE_KEY_INDEX: Partial<Record<NoteId, number>> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

// Black key is positioned after its left neighbor white key
const BLACK_KEY_LEFT_WHITE_INDEX: Partial<Record<NoteId, number>> = {
  Cs: 0, // between C and D
  Ds: 1, // between D and E
  Fs: 3, // between F and G
  Gs: 4, // between G and A
  As: 5, // between A and B
};

const MARGIN = 2; // horizontal margin per white key (×2 for both sides)
const KEY_SPACING = MARGIN * 2; // total horizontal space around each white key

export const KEYBOARD_HEIGHT = WHITE_KEY_HEIGHT + 8;
const KEYBOARD_WIDTH = 7 * (WHITE_KEY_WIDTH + KEY_SPACING);

interface KeyboardProps {
  pressedKey: NoteId | null;
  onPress: (noteId: NoteId) => void;
}

export const Keyboard: React.FC<KeyboardProps> = ({ pressedKey, onPress }) => {
  const { whiteNotes, blackNotes } = useMemo(() => {
    return {
      whiteNotes: NOTES.filter(n => !n.isSharp),
      blackNotes: NOTES.filter(n => n.isSharp),
    };
  }, []);

  // Compute left position (px) of a black key within the keyboard container
  const blackKeyLeft = (note: Note): number => {
    const leftWhiteIdx = BLACK_KEY_LEFT_WHITE_INDEX[note.id];
    if (leftWhiteIdx === undefined) return 0;
    // Center of gap between white key #leftWhiteIdx and #(leftWhiteIdx+1)
    const gapCenter = (leftWhiteIdx + 1) * (WHITE_KEY_WIDTH + KEY_SPACING) + MARGIN;
    return gapCenter - BLACK_KEY_WIDTH / 2;
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={[styles.keyboardContainer, { width: KEYBOARD_WIDTH, height: KEYBOARD_HEIGHT }]}>
        {/* White keys row */}
        <View style={styles.whiteKeysRow}>
          {whiteNotes.map(note => (
            <Key
              key={note.id}
              note={note}
              isPressed={pressedKey === note.id}
              onPress={onPress}
              style={styles.whiteKeySpacing}
            />
          ))}
        </View>

        {/* Black keys absolutely positioned on top */}
        {blackNotes.map(note => (
          <Key
            key={note.id}
            note={note}
            isPressed={pressedKey === note.id}
            onPress={onPress}
            style={{
              position: 'absolute',
              left: blackKeyLeft(note),
              top: 0,
              zIndex: 10,
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  keyboardContainer: {
    position: 'relative',
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  whiteKeySpacing: {
    marginHorizontal: MARGIN,
  },
  whiteKeysRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    left: 0,
    position: 'absolute',
    top: 0,
  },
});

import React, { useCallback, useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, ViewStyle } from 'react-native';
import { Note, NoteId } from '../pianoTypes';

export const WHITE_KEY_WIDTH = 46;
export const WHITE_KEY_HEIGHT = 130;
export const BLACK_KEY_WIDTH = 28;
export const BLACK_KEY_HEIGHT = 80;

interface KeyProps {
  note: Note;
  isPressed: boolean;
  onPress: (noteId: NoteId) => void;
  style?: ViewStyle;
}

export const Key = React.memo(({ note, isPressed, onPress, style }: KeyProps) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 60,
      useNativeDriver: true,
    }).start();
    onPress(note.id);
  }, [note.id, onPress, scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  if (note.isSharp) {
    return (
      <Animated.View
        style={[
          styles.blackKey,
          isPressed && styles.blackKeyPressed,
          { transform: [{ scale: scaleAnim }] },
          style,
        ]}
      >
        <TouchableOpacity
          style={styles.blackKeyTouchable}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          <Text style={styles.blackKeyLabel}>{note.label}</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.whiteKey,
        isPressed && styles.whiteKeyPressed,
        { transform: [{ scaleY: scaleAnim }] },
        style,
      ]}
    >
      <TouchableOpacity
        style={styles.whiteKeyTouchable}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <Text style={styles.whiteKeyLabel}>{note.label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  blackKey: {
    backgroundColor: '#1C1C1C',
    borderRadius: 4,
    elevation: 5,
    height: BLACK_KEY_HEIGHT,
    overflow: 'hidden',
    width: BLACK_KEY_WIDTH,
  },
  blackKeyLabel: {
    color: '#CCCCCC',
    fontSize: 7,
    fontWeight: '700',
  },
  blackKeyPressed: {
    backgroundColor: '#3A5A8A',
  },
  blackKeyTouchable: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 5,
  },
  whiteKey: {
    backgroundColor: '#F5F5F5',
    borderColor: '#AAAAAA',
    borderRadius: 4,
    borderWidth: 1,
    elevation: 2,
    height: WHITE_KEY_HEIGHT,
    marginHorizontal: 1,
    overflow: 'hidden',
    width: WHITE_KEY_WIDTH,
  },
  whiteKeyLabel: {
    color: '#444444',
    fontSize: 9,
    fontWeight: '700',
  },
  whiteKeyPressed: {
    backgroundColor: '#7BAFD4',
    elevation: 1,
  },
  whiteKeyTouchable: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
});

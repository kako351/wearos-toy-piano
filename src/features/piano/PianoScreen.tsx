import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Keyboard, KEYBOARD_HEIGHT } from './components/Keyboard';
import { usePiano } from './pianoUseCase';
import { SoundEngine } from '../../engines/sound/SoundEngine';

interface PianoScreenProps {
  engine: SoundEngine;
}

export const PianoScreen: React.FC<PianoScreenProps> = ({ engine }) => {
  const { state, pressKey, toggleSound } = usePiano(engine);
  const { soundType, pressedKey } = state;

  return (
    <View style={styles.root}>
      <StatusBar hidden />

      {/* Sound type toggle */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, soundType === 'toy' && styles.toggleBtnActive]}
          onPress={toggleSound}
          disabled={soundType === 'toy'}
        >
          <Text style={[styles.toggleLabel, soundType === 'toy' && styles.toggleLabelActive]}>
            TOY
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleBtn, soundType === 'piano' && styles.toggleBtnActive]}
          onPress={toggleSound}
          disabled={soundType === 'piano'}
        >
          <Text style={[styles.toggleLabel, soundType === 'piano' && styles.toggleLabelActive]}>
            PIANO
          </Text>
        </TouchableOpacity>
      </View>

      {/* Keyboard */}
      <View style={styles.keyboardWrapper}>
        <Keyboard pressedKey={pressedKey} onPress={pressKey} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  keyboardWrapper: {
    alignSelf: 'stretch',
    height: KEYBOARD_HEIGHT,
  },
  root: {
    alignItems: 'center',
    backgroundColor: '#111111',
    flex: 1,
    justifyContent: 'center',
  },
  toggleBtn: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  toggleBtnActive: {
    backgroundColor: '#4A90D9',
  },
  toggleLabel: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  toggleLabelActive: {
    color: '#FFFFFF',
  },
  toggleRow: {
    backgroundColor: '#2A2A2A',
    borderRadius: 20,
    flexDirection: 'row',
    marginBottom: 10,
    padding: 3,
  },
});

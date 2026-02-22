import React, {useMemo} from 'react'
import {View, Text, TouchableOpacity, StyleSheet, StatusBar} from 'react-native'
import {Keyboard, KEYBOARD_HEIGHT} from './components/Keyboard'
import {usePiano} from './pianoUseCase'
import {SoundEngine} from '../../engines/sound/SoundEngine'

interface PianoScreenProps {
  engine: SoundEngine
}

export const PianoScreen: React.FC<PianoScreenProps> = ({engine}) => {
  const {state, pressKey, toggleSound} = usePiano(engine)
  const {soundType, pressedKey} = state

  return (
    <View style={styles.root}>
      <StatusBar hidden />

      {/* Sound type toggle */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, soundType === 'toy' && styles.toggleBtnActive]}
          onPress={toggleSound}
          disabled={soundType === 'toy'}>
          <Text style={[styles.toggleLabel, soundType === 'toy' && styles.toggleLabelActive]}>
            TOY
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleBtn, soundType === 'piano' && styles.toggleBtnActive]}
          onPress={toggleSound}
          disabled={soundType === 'piano'}>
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
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleRow: {
    flexDirection: 'row',
    marginBottom: 10,
    borderRadius: 20,
    backgroundColor: '#2A2A2A',
    padding: 3,
  },
  toggleBtn: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  toggleBtnActive: {
    backgroundColor: '#4A90D9',
  },
  toggleLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
  },
  toggleLabelActive: {
    color: '#FFFFFF',
  },
  keyboardWrapper: {
    height: KEYBOARD_HEIGHT,
    alignSelf: 'stretch',
  },
})

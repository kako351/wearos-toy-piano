import React, { useMemo } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { PianoScreen } from '../features/piano/PianoScreen';
import { RNSoundEngine } from '../engines/sound/RNSoundEngine';

export default function App() {
  const engine = useMemo(() => new RNSoundEngine(), []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <PianoScreen engine={engine} />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

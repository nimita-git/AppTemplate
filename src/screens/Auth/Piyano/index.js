import {
  View, Text, TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, { useContext } from 'react';
import { styles as PiyanoStyle } from './style';

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Sound from "react-native-sound";
import { ThemeContext } from '../../../theme/ThemeContext';

const PiyanoScreen = props => {
  const {route} = props;
  const { theme, fontFamily } = useContext(ThemeContext);
  const styles = PiyanoStyle(theme, fontFamily);
  const sounds = route.params.sounds;
  const title = route.params.title;

  Sound.setCategory("Playback");

// Piano sound sets for 9 tabs


// Colorful piano keys
const keyColors = [
  "#FF4B4B",
  "#FF9F1C",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#843bff",
];
function playTune(file) {
  const sound = new Sound(file, Sound.MAIN_BUNDLE, (err) => {
    console.log("sound**",sound)
    if (err) return console.log("Error:", err);
    sound.play(() => sound.release());
  });
}


  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.pianoRow}>
        {sounds.map((sound, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.key, { backgroundColor: keyColors[index] }]}
            onPress={() => playTune(sound)}
          >
            <Text style={styles.keyText}>Key {index + 1}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}


export default PiyanoScreen;

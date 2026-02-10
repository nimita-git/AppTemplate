import HomeVideoScreen from './HomeVideo';
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Sound from "react-native-sound";


// Piano sound sets for 9 tabs
const soundSets = [
  ["c1.mp3", "d1.mp3", "e1.mp3", "f1.mp3", "g1.mp3", "a1.mp3"],
  ["g1.mp3", "a1.mp3", "b1.mp3", "c1.mp3", "d1.mp3", "e1.mp3"],
  ["f1.mp3", "e1.mp3", "d1.mp3", "c1.mp3", "b1.mp3", "a1.mp3"],
  ["c1.mp3", "c1.mp3", "g1.mp3", "g1.mp3", "a1.mp3", "f1.mp3"],
  ["c1.mp3", "d1.mp3", "c1.mp3", "d1.mp3", "e1.mp3", "f1.mp3"],
  ["d1.mp3", "f1.mp3", "a1.mp3", "c1.mp3", "g1.mp3", "b1.mp3"],
  ["a1.mp3", "g1.mp3", "f1.mp3", "e1.mp3", "d1.mp3", "c1.mp3"],
  ["e1.mp3", "f1.mp3", "g1.mp3", "a1.mp3", "b1.mp3", "c1.mp3"],
  ["b1.mp3", "a1.mp3", "g1.mp3", "f1.mp3", "e1.mp3", "d1.mp3"],
];

// Colorful piano keys
const keyColors = [
  "#FF4B4B",
  "#FF9F1C",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#843bff",
];

// PLAY SOUND FUNCTION
function playTune(file) {
  const sound = new Sound(file, Sound.MAIN_BUNDLE, (err) => {
    if (err) return console.log("Error:", err);
    sound.play(() => sound.release());
  });
}

// PIANO SCREEN
function PianoScreen({ route }) {
  const sounds = route.params.sounds;
  const title = route.params.title;
  Sound.setCategory("Playback");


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

// HOME GRID SCREEN
function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <FlatList
        data={Array.from({ length: 9 }, (_, i) => i)}
        keyExtractor={(item) => item.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.gridButton}
            onPress={() =>
              navigation.navigate("Piano", {
                title: `Piano ${item + 1}`,
                sounds: soundSets[item],
              })
            }
          >
            <Text style={styles.gridText}>Piano {item + 1}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const Stack = createStackNavigator();

// MAIN APP
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Piano" component={PianoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// STYLES
const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  gridButton: {
    flex: 1,
    margin: 8,
    backgroundColor: "#4D96FF",
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  gridText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  pianoRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  key: {
    width: 55,
    height: 180,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 10,
  },
  keyText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

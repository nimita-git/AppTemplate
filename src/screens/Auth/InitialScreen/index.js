import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  ImageBackground
} from 'react-native';
import React, { useContext, useEffect, useRef } from 'react';
import { styles as InitialScreenStyle } from './style';
import { ThemeContext } from '../../../theme/ThemeContext';
import { images } from '../../../assets';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import HomeVideo from '../HomeVideo';
import { Icon } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';


const InitialScreen = props => {
  const navigation = useNavigation()
  const { theme, fontFamily } = useContext(ThemeContext);
  const styles = InitialScreenStyle(theme, fontFamily);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const popup = useRef(new Animated.Value(0)).current;

  // const soundSets = [
  //   ["c1.mp3", "d1.mp3", "e1.mp3", "f1.mp3", "g1.mp3", "a1.mp3"],
  //   ["g1.mp3", "a1.mp3", "b1.mp3", "c1.mp3", "d1.mp3", "e1.mp3"],
  //   ["f1.mp3", "e1.mp3", "d1.mp3", "c1.mp3", "b1.mp3", "a1.mp3"],
  //   ["c1.mp3", "c1.mp3", "g1.mp3", "g1.mp3", "a1.mp3", "f1.mp3"],
  //   ["c1.mp3", "d1.mp3", "c1.mp3", "d1.mp3", "e1.mp3", "f1.mp3"],
  //   ["d1.mp3", "f1.mp3", "a1.mp3", "c1.mp3", "g1.mp3", "b1.mp3"],
  //   ["a1.mp3", "g1.mp3", "f1.mp3", "e1.mp3", "d1.mp3", "c1.mp3"],
  //   ["e1.mp3", "f1.mp3", "g1.mp3", "a1.mp3", "b1.mp3", "c1.mp3"],
  //   ["b1.mp3", "a1.mp3", "g1.mp3", "f1.mp3", "e1.mp3", "d1.mp3"],
  // ];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      popup.setValue(1);
      Animated.spring(popup, {
        toValue: 1.1,
        useNativeDriver: true,
        friction: 1,
        tension: 200,
      }).start();
      return () => { };
    }, [])
  );


  const DATA = Array.from({ length: 10 }).map((_, i) => ({
    id: (i + 1).toString(),
    title: `Item ${i + 1}`,
  }));

  const scrollY = useRef(new Animated.Value(0)).current;
  const diffClamp = Animated?.diffClamp(scrollY, 0, 70);

  const headerTranslateY = diffClamp.interpolate({
    inputRange: [0, 70],
    outputRange: [0, -70],
    extrapolate: 'clamp',
  });

  const menuBgColor = diffClamp.interpolate({
    inputRange: [0, 70],
    outputRange: ['transparent', '#7f7f7f'],
    extrapolate: 'clamp',
  });


  const Item = ({ item }) => (
    <TouchableOpacity style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <ImageBackground
        source={{uri:'	https://images.pexels.com/photos/414612/pexels-pho…s=srgb&dl=pexels-souvenirpixels-414612.jpg&fm=jpg'}} // your image
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.container}>
          <Animated.View
            style={[
              styles.menuContainer,
              {
                backgroundColor: menuBgColor,

              },
            ]}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              style={{ padding: 20 }}
            >
              <Image source={images.Menu} style={{ width: 22, height: 22 }} resizeMode="contain" />
            </TouchableOpacity>
          </Animated.View>
          <Animated.View
            style={[
              styles.bottomQueryContainer
            ]}
          >
            <Icon
              name="home"
              type="feather"
              color="#517fa4"
              size={28}
            />
          </Animated.View>

          <Animated.View
            style={[styles.appTextAnimi, {
              transform: [{ translateY: headerTranslateY }],

            }]}
          >
            <View style={styles?.appTextView}>
              <Text style={styles.appText}>
                Jitter
              </Text>

              <Text
                style={styles.loginText}
              >
                Log in
              </Text>
            </View>
          </Animated.View>

          <Animated.FlatList
            data={DATA}
            renderItem={Item}
            keyExtractor={item => item.id}
            contentContainerStyle={{
              paddingTop: 90,
              paddingBottom: 30,
            }}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: true }
            )}
            scrollEventThrottle={16}
            ListHeaderComponent={
              <>
                <Animated.Text
                  style={[styles?.welcomeText, {
                    transform: [{ scale: popup }],

                  }]}
                >
                  {`👋 Welcome!\nWe're so glad you're here.\n Let's make something awesome together! ✨`}
                </Animated.Text>

              </>

            }
          />


          {/* <Animated.FlatList
        data={Array.from({ length: 9 }, (_, i) => i)}
        keyExtractor={(item) => item.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.gridButton}
            onPress={() =>
              navigation.navigate("Piyano", {
                title: `Piyano ${item + 1}`,
                sounds: soundSets[item],
              })
            }
          >
            <Text style={styles.gridText}>Piano {item + 1}</Text>
          </TouchableOpacity>
        )}
      /> */}
        </View>
      </ImageBackground>
    </>

  );
};

export default InitialScreen;

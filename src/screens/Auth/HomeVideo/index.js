import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import {styles as HomeVideoStyle} from './style';
import { ThemeContext } from '../../../theme/ThemeContext';
import Video from 'react-native-video';

const HomeVideo = props => {
  const {navigation} = props;
  const {theme, fontFamily} = useContext(ThemeContext);
  const styles = HomeVideoStyle(theme, fontFamily);
  return (
    <View style={styles.container}>
    <Video
      source={{ uri: 'https://assets.jitter.video/video-hero-sd-10.mp4'}}
      style={styles.video}
      controls={false}
      resizeMode="contain"
      paused={false} 
      repeat={true}
    />
  </View>
  );
};

export default HomeVideo;

import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import {styles as HomeScreenStyle} from './style';
import { ThemeContext } from '../../../theme/ThemeContext';
import Video from 'react-native-video';

const HomeScreen = props => {
  const {navigation} = props;
  const {theme, fontFamily} = useContext(ThemeContext);
  const styles = HomeScreenStyle(theme, fontFamily);
  return (
    <View style={styles.container}>
  <Text>nimita</Text>
  </View>
  );
};

export default HomeScreen;

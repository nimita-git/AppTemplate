import {
  View, Text,
} from 'react-native';
import React, { useContext } from 'react';
import { styles as LoginScreenStyle } from './style';
import { ThemeContext } from '../../../theme/ThemeContext';

const LoginScreen = props => {
  const {route} = props;
  const { theme, fontFamily } = useContext(ThemeContext);
  const styles = LoginScreenStyle(theme, fontFamily);


  return (
    <View style={styles.container}>
      <View style={{width:"50%",alignSelf:"center",top:60}}>
      <Text style={styles.title}>LOGIN TO YOUR ACCOUNT</Text>
      </View>
    
    </View>
  );
}


export default LoginScreen;

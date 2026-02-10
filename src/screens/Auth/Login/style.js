import { ThemeConsumer } from '@rneui/themed';
import { StyleSheet } from 'react-native';

export const styles = (theme, fontFamily) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'pink'
    },
    title: {
      color: theme.APP_THEME_FONT,
      fontWeight: "bold",
      fontSize: 25,
      fontFamily: fontFamily?.MontserratBold,
      textAlign: "center"
    }
  },
  )

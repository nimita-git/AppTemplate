import { StyleSheet } from 'react-native';

export const styles = (theme, fontFamily) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    menuContainer: {
      backgroundColor: 'gray',
      alignSelf: "flex-end",
      alignContent: "center",
      position: 'absolute',
      top: 10,
      right: 15,
      height: 50,
      width: 50,
      borderRadius: 25,
      zIndex: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: 30
    },
    item: {
      padding: 20,
      margin: 10
    },
    welcomeText: {
      fontSize: 18,
      textAlign: "center",
      fontWeight: "bold",
      marginVertical: 50,
      paddingHorizontal: 20,
    },
    loginText: {
      color: theme?.HEADER_COLOR,
      fontFamily: fontFamily?.MontserratBold,
      fontSize: 15,
      fontWeight: "900"
    },
    appText: {
      color: theme?.HEADER_COLOR,
      fontWeight: "bold",
      fontSize: 22,
    },
    appTextView: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      width: '85%'
    },
    appTextAnimi: {
      backgroundColor: '#e9eaec',
      height: 60,
      justifyContent: 'center',
      borderRadius: 10,
      marginHorizontal: 10,
      position: 'absolute',
      top: 10,
      left: 0,
      right: 0,
      zIndex: 20,
      paddingHorizontal: 15,
    },
    bottomQueryContainer: {
      backgroundColor: '#e9eaec',
      alignSelf: "flex-end",
      // alignContent: "center",
      position: 'absolute',
      // top: 0,
      bottom: 10,
      right: 10,
      height: 50,
      width: 50,
      borderRadius: 25,
       zIndex: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    background: {
      flex: 1,
      width: "100%",
      height: "100%",
    },
  
    overlay: {
      alignItems: 'center',
      paddingHorizontal: 20,
      backgroundColor: 'rgba(0,0,0,0.4)', // optional dark overlay
      paddingVertical: 40,
    },
  });

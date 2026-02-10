import { StyleSheet } from 'react-native';

export const styles = (theme, fontFamily) =>
  StyleSheet.create({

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
  },
  )

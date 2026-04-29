import { Button } from "@react-navigation/elements";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TabQ1Screen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ height: "100%" }}>
        <ScrollView style={styles.main}>
          <View
            style={{
              height: "100%",
              flex: 1,
              flexDirection: "column",
              gap: 20,
            }}
          >
            <View style={styles.container}>
              <Button style={styles.button}>Home</Button>
              <Button style={styles.button}>Perfil</Button>
            </View>

            <View style={styles.cardContainer}>
              <View
                style={{
                  padding: 5,
                  width: "100%",
                  height: "80%",
                  backgroundColor: "red",
                }}
              />
            </View>

            <View style={styles.cardContainer}>
              <View
                style={{
                  backgroundColor: "red",
                  width: "40%",
                  height: "60%",
                }}
              />

              <View
                style={{
                  backgroundColor: "red",
                  width: "40%",
                  height: "60%",
                }}
              />
            </View>

            <View style={styles.cardContainer}>
              <View
                style={{
                  backgroundColor: "red",
                  width: "100%",
                  height: "50%",
                }}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    flexDirection: "column",
    backgroundColor: "#151718",
    padding: 20,
    paddingHorizontal: 30,

    height: "50%",
  },
  container: {
    flexDirection: "row",
    gap: 8,

    height: "25%",
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    height: "100%",
    padding: 10,
    paddingHorizontal: 20,
    backgroundColor: "gray",

    borderColor: "white",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 8,
  },
  button: {
    flex: 1,
    backgroundColor: "#1D3D47",
    borderRadius: 8,
    color: "white",
  },
});

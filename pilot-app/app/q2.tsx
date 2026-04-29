import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TabQ2Screen() {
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
            <View
              style={[styles.container, { justifyContent: "space-between" }]}
            >
              <View style={styles.circle}></View>
              <View style={styles.circle}></View>
              <View style={styles.circle}></View>
            </View>

            <View
              style={[styles.container, { justifyContent: "space-evenly" }]}
            >
              <View style={styles.square}></View>
              <View style={styles.square}></View>
              <View style={styles.square}></View>
            </View>

            <View
              style={[
                styles.container,
                {
                  height: "60%",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                },
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                }}
              >
                <View style={styles.square}></View>
                <View style={styles.square}></View>
                <View style={styles.square}></View>
                <View style={styles.square}></View>
              </View>
            </View>

            <View
              style={[
                styles.container,
                { flexDirection: "column", justifyContent: "center" },
              ]}
            >
              <View
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 5,
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 20,
                }}
              >
                <View style={styles.square}></View>
                <View style={styles.square}></View>
              </View>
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
    height: "20%",
    paddingVertical: 20,
    paddingHorizontal: 5,
    flexDirection: "row",
    backgroundColor: "gray",

    borderColor: "white",
    borderWidth: 1.5,
    borderRadius: 8,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 50,
    backgroundColor: "red",
  },

  square: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: "red",
  },
});

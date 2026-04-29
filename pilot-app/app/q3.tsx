import { CardInfo } from "@/components/card-info";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TabQ3Screen() {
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
            <CardInfo
              titleText="Texto exemplo"
              subtitle="Subtitutlo qualquer"
              buttonText="Clique aqui"
            ></CardInfo>

            <CardInfo
              titleText="Texto exemplo"
              subtitle="Subtitutlo qualquer"
              buttonText="Clique aqui"
            ></CardInfo>

            <CardInfo
              titleText="Ipsum Ipsum ipsum"
              subtitle="Subtitutlo qualquer"
              buttonText="Clique aqui"
            ></CardInfo>

            <CardInfo
              titleText="Texto exemplo"
              subtitle="Subtitutlo qualquer"
              buttonText="Clique aqui"
            ></CardInfo>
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
  card: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 10,

    width: "100%",
    height: "100%",
    padding: 20,
    backgroundColor: "white",

    borderColor: "white",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 8,
  },
  cardInfo: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 10,
  },
  circle: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: "gray",
  },
  button: {
    width: "100%",
    borderRadius: 10,
  },
});

import { Button } from "@react-navigation/elements";
import { StyleSheet, Text, View } from "react-native";

interface CardInfoProps {
  titleText: string;
  subtitle: string;
  buttonText: string;
}

export function CardInfo({ titleText, subtitle, buttonText }: CardInfoProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <View style={styles.circle}></View>
        <View>
          <Text style={styles.title}>{titleText}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      <Button style={styles.button}>{buttonText}</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 10,

    width: "100%",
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
  title: {
    fontSize: 16,
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
  },
});

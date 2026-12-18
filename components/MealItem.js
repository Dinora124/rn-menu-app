import {
  View,
  Image,
  Platform,
  Pressable,
  Text,
  StyleSheet,
} from "react-native";

function MealItem({
  imageUrl,
  title,
  duration,
  complexity,
  affordability,
  onPress,
}) {
  function handlePress() {
    onPress();
  }
  return (
    <View style={styles.mealItem}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) =>
          pressed ? [styles.button, styles.pressed] : styles.button
        }
        onPress={handlePress}
      >
        <View style={styles.header}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{title}</Text>
          </View>
        </View>
        <View style={styles.details}>
          <Text style={styles.detailText}>{duration}</Text>
          <Text style={styles.detailText}>{complexity.toUpperCase()}</Text>
          <Text style={styles.detailText}>{affordability.toUpperCase()}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default MealItem;

const styles = StyleSheet.create({
  mealItem: {
    margin: 16,
    borderRadius: 12,
    backgroundColor: "white",

    // Android shadow
    elevation: 4,

    // iOS shadow
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,

    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },

  button: {
    flex: 1,
  },

  pressed: {
    opacity: 0.75,
  },

  header: {
    height: 200,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  titleContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 6,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },

  details: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 12,
  },

  detailText: {
    fontSize: 14,
    color: "#555",
  },
});

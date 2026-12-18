import { Pressable, StyleSheet, View, Text, Platform } from "react-native";

function CategoryGridTitle({ title, color, onPress }) {
  function handlePress() {
    onPress();
  }
  return (
    <View style={styles.gridItem}>
      <Pressable
        onPress={handlePress}
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
        ]}
      >
        <View style={[styles.innerContainer, { backgroundColor: color }]}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default CategoryGridTitle;

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 12,
    height: 150,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    backgroundColor: "white",
  },

  button: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
  },

  buttonPressed: {
    opacity: 0.7,
  },

  innerContainer: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
});

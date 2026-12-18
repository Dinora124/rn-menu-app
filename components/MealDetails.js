import { View, Text, StyleSheet } from "react-native";

function MealDetails({ duration, affordability, complexity, textStyle }) {
  return (
    <View>
      <Text>{duration}</Text>
      <Text>{affordability}</Text>
      <Text>{complexity}</Text>
    </View>
  );
}

export default MealDetails;

const styles = StyleSheet.create({});

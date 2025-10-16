import CurrentExercise from "@/components/CurrentExercise";
import { Text, View } from "react-native";

const workouts = [
  { id: "1", name: "Push Ups" },
  { id: "2", name: "Squats" },
  { id: "3", name: "Plank" },
];

export default function WorkoutList() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>Workouts</Text>
      <CurrentExercise exercise={{ name: "Push Ups", reps: 15, sets: 3 }} />
    </View>
  );  
}
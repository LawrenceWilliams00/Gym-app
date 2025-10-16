import { useEffect, useState } from "react";
import { Text, View } from "react-native";

interface exerciseProps {
  name: string;
  reps: number;
  sets: number;
  id?: string;
}

const CurrentExercise = ({exercise} : {exercise: exerciseProps}) => {
    const [timer, setTimer] = useState(50);

  // start once; clear on unmount
  useEffect(() => {
    const id = setInterval(() => {
      setTimer((t) => t + 1); // functional update avoids stale closure
    }, 1000);

    return () => clearInterval(id);
  }, []);

  // optional: reset when the exercise changes
  useEffect(() => {
    setTimer(50);
  }, [exercise?.id]);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;
  const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return (
    <View>
      <Text>Name: {exercise.name}</Text>
      <Text>Time: {formatted}</Text>
    </View>
  );
};

export default CurrentExercise;

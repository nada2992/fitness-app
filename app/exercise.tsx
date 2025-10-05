import { fetchExercisesByBodyParts } from "@/api/exerciseDB";
import ExerciseList from "@/components/ExerciseList";
import { bodyParts } from "@/constants";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function Exercises() {
  const router = useRouter();
  const { name: bodyPartName } = useLocalSearchParams();
  const imageSource = bodyParts.find(
    (bp) => bp.name.toLowerCase() === (bodyPartName as string)?.toLowerCase()
  )?.image;
  const [exercises, setExercises] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bodyPartName) {
      getExercises(bodyPartName as string);
    }
  }, [bodyPartName]);

  const getExercises = async (bodypart: string) => {
    try {
      setLoading(true);
      const data = await fetchExercisesByBodyParts(bodypart.toLowerCase());

      const filteredData = data.filter(
        (ex: any) => ex.gifUrl && ex.gifUrl.trim() !== ""
      );

      setExercises(filteredData);
    } catch (error) {
      console.error("Error fetching or processing exercises:", error);
      setExercises([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView>
      <StatusBar style="light" />

      <Image
        source={imageSource}
        style={{
          width: wp(100),
          height: hp(45),
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }}
      />

      <TouchableOpacity
        onPress={() => router.back()}
        className="bg-rose-500 mx-4 absolute flex justify-center items-center pr-1 rounded-full"
        style={{ height: hp(5.5), width: hp(5.5), marginTop: hp(7) }}
      >
        <Ionicons name="caret-back-outline" size={hp(4)} color="white" />
      </TouchableOpacity>

      <View className="mx-4 space-y-3 mt-4">
        <Text
          style={{ fontSize: hp(3) }}
          className="font-semibold text-neutral-700"
        >
          {bodyPartName
            ? `${
                (bodyPartName as string).charAt(0).toUpperCase() +
                (bodyPartName as string).slice(1)
              } Exercises`
            : "Exercises"}
        </Text>

        <View className="mb-10">
          {loading ? (
            <ActivityIndicator size="large" color="#f43f5e" className="mt-20" />
          ) : (
            <ExerciseList data={exercises} />
          )}
        </View>
      </View>
    </ScrollView>
  );
}

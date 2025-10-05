import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { FadeInDown } from "react-native-reanimated";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ExerciseDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const item = React.useMemo(() => {
    try {
      return JSON.parse(params.item as string);
    } catch {
      return null;
    }
  }, [params.item]);

  if (!item) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Invalid exercise data</Text>
      </View>
    );
  }

  return (
    <View className="flex flex-1">
      <View className="shadow-md bg-neutral-200 rounded-b-[40px]">
        <Image
          source={{ uri: item.gifUrl }}
          contentFit="cover"
          style={{
            width: wp(100),
            height: wp(100),
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
          }}
        />
        <TouchableOpacity
          onPress={() => router.back()}
          className="mx-2 absolute rounded-full mt-2 right-0"
        >
          <Ionicons name="close-circle" size={hp(3)} color="#f43f5e" />
        </TouchableOpacity>
      </View>

      <ScrollView
        className="mx-4 space-y-2 mt-3"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        <Animated.Text
          entering={FadeInDown.duration(300).springify()}
          style={{ fontSize: hp(3.5) }}
          className="font-semibold text-neutral-800 tracking-wide"
        >
          {item.name}
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(100).duration(300).springify()}
          style={{ fontSize: hp(2) }}
          className="text-neutral-700 tracking-wide mt-3"
        >
          Equipment
          <Text className="font-bold text-neutral-800"> {item?.equipment}</Text>
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(200).duration(300).springify()}
          style={{ fontSize: hp(2) }}
          className="text-neutral-700 tracking-wide mt-2"
        >
          Target
          <Text className="font-bold text-neutral-800"> {item?.target}</Text>
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(300).duration(300).springify()}
          style={{ fontSize: hp(3) }}
          className="font-semibold text-neutral-800 tracking-wide mt-3"
        >
          Instructions
        </Animated.Text>
        {item?.instructions &&
          item.instructions
            .split(",")
            .map((instruction: string, index: number) => (
              <Animated.Text
                entering={FadeInDown.delay(400).duration(300).springify()}
                key={index.toString()}
                style={{ fontSize: hp(1.7) }}
                className="text-neutral-800 mt-2"
              >
                {instruction.trim()}
              </Animated.Text>
            ))}
      </ScrollView>
    </View>
  );
}

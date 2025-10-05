import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

export default function ExerciseList({ data }: { data: any[] }) {
  const router = useRouter();

  if (!data || data.length === 0) {
    return (
      <View className="flex-1 justify-center items-center mt-10">
        <Text style={{ fontSize: hp(2) }} className="text-neutral-500">
          No exercises found.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      numColumns={2}
      keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 60,
        paddingTop: 20,
      }}
      columnWrapperStyle={{
        justifyContent: "space-between",
      }}
      renderItem={({ item, index }) => (
        <ExerciseCard index={index} router={router} item={item} />
      )}
    />
  );
}

const ExerciseCard = ({
  item,
  index,
  router,
}: {
  item: any;
  router: any;
  index: number;
}) => {
  const handlePress = () => {
    router.push({
      pathname: "/exerciseDetails",
      params: { item: JSON.stringify(item) },
    });
  };

  const getImageSource = () => {
    if (item.gifUrl && item.gifUrl.startsWith("http")) {
      return { uri: item.gifUrl };
    }
    if (item.gifurl) {
      const cleanGifUrl = item.gifurl.startsWith(".")
        ? item.gifurl.substring(1)
        : item.gifurl;
      return { uri: `http://192.168.0.105:5000${cleanGifUrl}` };
    }
    try {
      const bodyPart = item.bodyPart?.toLowerCase();

      switch (bodyPart) {
        case "back":
          return require("@/assets/images/back.png");
        case "chest":
          return require("@/assets/images/chest.png");
        case "legs":
        case "lower legs":
          return require("@/assets/images/lowerLegs.png");
        case "cardio":
          return require("@/assets/images/cardio.png");
        case "lower arms":
          return require("@/assets/images/lowerArms.png");
        case "neck":
          return require("@/assets/images/neck.png");
        default:
          return require("@/assets/images/slide1.png");
      }
    } catch (error) {
      console.warn("Local asset not found:", error);
      return require("@/assets/images/slide1.png");
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(400)
        .delay(index * 200)
        .springify()}
    >
      <TouchableOpacity
        onPress={handlePress}
        style={{ width: wp(44), marginBottom: hp(2) }}
      >
        <View className="bg-neutral-200 shadow rounded-[25px] overflow-hidden">
          <Image
            source={getImageSource()}
            style={{ width: wp(44), height: wp(52), borderRadius: 25 }}
            contentFit="cover"
            onError={(e) => console.log("Image loading error:", e)}
          />
        </View>
        <Text
          style={{ fontSize: hp(1.7) }}
          className="text-neutral-700 font-semibold ml-1 tracking-wide mt-2"
        >
          {item?.name?.length > 20
            ? item.name.slice(0, 20) + "..."
            : item.name || "Unnamed Exercise"}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

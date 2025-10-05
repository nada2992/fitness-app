import { bodyParts } from "@/constants";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

export default function BodyParts() {
  const router = useRouter();
  return (
    <View className="mx-4 flex-1">
      <Text
        style={{ fontSize: hp(3) }}
        className="font-semibold text-neutral-700"
      >
        Exercises
      </Text>

      <FlatList
        data={bodyParts}
        numColumns={2}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 60,
          paddingTop: 20,
        }}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 15,
        }}
        renderItem={({ item, index }) => (
          <BodyPartCard router={router} item={item} index={index} />
        )}
      />
    </View>
  );
}

const BodyPartCard = ({
  item,
  index,
  router,
}: {
  item: any;
  index: number;
  router: any;
}) => {
  return (
    <Animated.View
      entering={FadeInDown.duration(400)
        .delay(index * 200)
        .springify()}
    >
      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/exercise",
            params: {
              name: item.name,
              image: item.image,
            },
          })
        }
        activeOpacity={0.9}
        style={{
          width: wp(44),
          height: wp(52),
          borderRadius: 35,
          overflow: "hidden",
        }}
        className="mb-2 bg-gray-100"
      >
        <Image
          source={item.image}
          resizeMode="cover"
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 35,
          }}
        />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.85)"]}
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: wp(18),
            borderBottomLeftRadius: 35,
            borderBottomRightRadius: 35,
          }}
        />

        <View
          style={{
            position: "absolute",
            bottom: 12,
            width: "100%",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: hp(2.3),
            }}
            className="text-white font-semibold tracking-wide capitalize"
          >
            {item.name}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

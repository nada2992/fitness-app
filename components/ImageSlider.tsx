import { sliderImages } from "@/constants";
import React, { useRef } from "react";
import { Animated, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

export default function ImageSlider() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <Carousel
      data={sliderImages}
      loop
      autoPlay
      renderItem={({ item, index }) => (
        <ParallaxItemCard item={item} index={index} scrollX={scrollX} />
      )}
      width={wp(100) - 70}
      autoPlayInterval={4000}
      style={{
        width: wp(100),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onProgressChange={(_, absoluteProgress) => {
        scrollX.setValue(absoluteProgress * (wp(100) - 70));
      }}
    />
  );
}

const ParallaxItemCard = ({
  item,
  index,
  scrollX,
}: {
  item: any;
  index: number;
  scrollX: Animated.Value;
}) => {
  const inputRange = [
    (index - 1) * (wp(100) - 70),
    index * (wp(100) - 70),
    (index + 1) * (wp(100) - 70),
  ];

  // Slight vertical parallax effect
  const translateY = scrollX.interpolate({
    inputRange,
    outputRange: [-10, 0, -10],
    extrapolate: "clamp",
  });

  // Center item bigger, sides smaller
  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [0.9, 1, 0.9],
    extrapolate: "clamp",
  });

  // Center item fully visible, sides faded
  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.5, 1, 0.5],
    extrapolate: "clamp",
  });

  return (
    <View
      style={{
        width: wp(100) - 70,
        height: hp(25),
        borderRadius: 30,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Animated.Image
        source={item}
        style={[
          {
            width: "100%",
            height: "100%",
            resizeMode: "cover",
            borderRadius: 30,
          },
          {
            transform: [{ translateY }, { scale }],
            opacity,
          },
        ]}
      />
    </View>
  );
};

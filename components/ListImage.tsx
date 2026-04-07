/** @format */

import React from "react";
import { Dimensions, StyleProp, ViewStyle } from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

type Props = {
  imageUrl: string;
  imageWidth: number;
  style?: StyleProp<ViewStyle>;
  scrollOffset: SharedValue<number>;
  index: number;
  itemWidth: number;
};

const { width: ScreenWidth } = Dimensions.get("window");

const ListImage = ({
  imageUrl,
  imageWidth,
  style,
  scrollOffset,
  index,
  itemWidth,
}: Props) => {
  const inputRange = [
    itemWidth * (index - 1),
    itemWidth * index,
    itemWidth * (index + 1),
  ];

  const rImageStyle = useAnimatedStyle(() => {
    const outputRange = [-ScreenWidth / 2, 0, ScreenWidth / 2];
    const translateX = interpolate(scrollOffset.value, inputRange, outputRange);

    return {
      transform: [
        {
          scale: 1.65,
        },
        {
          translateX: translateX,
        },
      ],
    };
  }, []);

  const rContainerStyle = useAnimatedStyle(() => {
    const outputRange = [1, 1.05, 1];
    const scale = interpolate(scrollOffset.value, inputRange, outputRange);

    return {
      transform: [
        {
          scale,
        },
      ],
    };
  }, []);
  return (
    <Animated.View
      style={[
        style,
        {
          overflow: "hidden",
          borderRadius: 20,
        },
        rContainerStyle,
      ]}
    >
      <Animated.Image
        key={imageUrl}
        source={{
          uri: imageUrl,
        }}
        resizeMode={'cover'}
        style={[
          {
            width: imageWidth,
            aspectRatio: 0.6,
          },
          rImageStyle,
        ]}
      />
    </Animated.View>
  );
};

export default ListImage;

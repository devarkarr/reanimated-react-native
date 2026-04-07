/** @format */

import React from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const circelRadius = 30;

const SpatialTabGesture = () => {
  const left = useSharedValue(0);
  const top = useSharedValue(0);
  const scale = useSharedValue(0);

  const previousLeft = useSharedValue(0);
  const previousTop = useSharedValue(0);

  const tapGesture = Gesture.Tap().onBegin((event) => {
    previousLeft.value = left.value;
    previousTop.value = top.value;
    left.value = event.x - circelRadius;
    top.value = event.y - circelRadius;
  });

  const rStyle = useAnimatedStyle(() => {
    return {
      left: left.value,
      top: top.value,
      transform: [
        {
          scale: scale.value,
        },
      ],
    };
  });

  const prevRStyle = useAnimatedStyle(() => {
    return {
      left: previousLeft.value,
      top: previousTop.value,
    };
  });

  useAnimatedReaction(
    () => {
      return left.value;
    },
    (curr, prev) => {
      if (curr !== prev && curr !== 0) {
        cancelAnimation(scale);
        scale.value = 0;
        scale.value = withSpring(1, {
          mass: 0.5,
        });
      }
    }
  );

  const animatedLeft = useDerivedValue(() => {
    return withTiming(left.value, {
      duration: 1000,
      easing: Easing.inOut(Easing.quad),
    });
  }, []);

  const animatedTop = useDerivedValue(() => {
    return withTiming(top.value, {
      duration: 1000,
      easing: Easing.inOut(Easing.quad),
    });
  }, []);

  const magicStyle = useAnimatedStyle(() => {
    return {
      left: animatedLeft.value,
      top: animatedTop.value,
    };
  });

  return (
    <GestureDetector gesture={tapGesture}>
      <View style={style.container}>
        <Animated.View style={[style.baseCircle, rStyle]} />
        <Animated.View style={[style.baseCircle, prevRStyle]} />
        <Animated.View
          style={[
            style.baseCircle,
            {
              backgroundColor: "lightgreen",
            },
            magicStyle,
          ]}
        />
      </View>
    </GestureDetector>
  );
};

export default SpatialTabGesture;

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  baseCircle: {
    width: circelRadius * 2,
    height: circelRadius * 2,
    borderRadius: circelRadius,
    backgroundColor: "#2f2f2f",
    position: "absolute",
  },
});

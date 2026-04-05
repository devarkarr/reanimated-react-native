/** @format */

import ContentView from "@/components/ContentView";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const PenGesture = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });
  const isDragging = useSharedValue(false);

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      isDragging.value = true;
      context.value = {
        x: translateX.value,
        y: translateY.value,
      };
    })
    .onUpdate((event) => {
      translateX.value = event.translationX + context.value.x;
      translateY.value = event.translationY + context.value.y;
    })
    .onFinalize(() => {
      isDragging.value = false;
    });

  const rotate = useDerivedValue(() => {
    return withSpring(isDragging.value ? "45deg" : "0deg");
  }, []);

  const scale = useDerivedValue(() => {
    return withSpring(isDragging.value ? 0.9 : 1);
  }, []);

  const color = useDerivedValue(() => {
    if (isDragging.value) {
      return "lightgreen";
    }
    if (translateY.value > 0) {
      return "white ";
    }
    if (translateY.value < 0) {
      return "black";
    }
    return "lightgreen";
  }, []);

  const rStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: color.value,
      transform: [
        {
          translateX: translateX.value,
        },
        {
          translateY: translateY.value,
        },
        {
          rotate: rotate.value,
        },
        {
          scale: scale.value,
        },
      ],
    };
  });

  return (
    <ContentView>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[style.square, rStyle]} />
      </GestureDetector>

      <View style={style.background} />
    </ContentView>
  );
};

export default PenGesture;

const style = StyleSheet.create({
  square: {
    width: 100,
    height: 100,
    backgroundColor: "lightgreen",
    borderWidth: 2,
    borderColor: "white",
    shadowColor: "black",
    borderRadius: 30,
  },
  background: {
    width: "100%",
    height: "50%",
    position: "absolute",
    bottom: 0,
    left: 0,
    backgroundColor: "black",
    zIndex: -1,
  },

  nextRoute: {
    marginTop: 20,
    color: "blue",
    fontSize: 16,
  },
});

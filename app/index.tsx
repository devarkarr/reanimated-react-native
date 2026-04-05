/** @format */

import ContentView from "@/components/ContentView";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export default function Index() {
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const rStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotate.value}deg` },
        {
          translateX: translateX.value,
        },
        {
          translateY: translateY.value,
        },
      ],
    };
  });

  const onPress = () => {
    const maxTranslationMount = 100;
    const Tx = Math.random() * maxTranslationMount * 2 - maxTranslationMount;
    const Ty = Math.random() * maxTranslationMount * 2 - maxTranslationMount;
    translateX.value = withSpring(Tx);
    translateY.value = withSpring(Ty);
  };

  return (
    <ContentView>
      <Animated.View
        onTouchStart={() => {
          scale.value = withTiming(2);
          // rotate.value = withTiming(rotate.value + 180);
        }}
        onTouchEnd={() => {
          scale.value = withTiming(1);
          // rotate.value = withRepeat(withTiming(rotate.value + 90), 4, false);
          rotate.value = withTiming(rotate.value + 90);
        }}
        style={[style.square, rStyle]}
      />
      <TouchableOpacity style={style.button} onPress={onPress}>
        <Text style={style.buttonLabel}>Press Me</Text>
      </TouchableOpacity>
      <Link href="/pan-gesture">
        <Text style={style.nextRoute}>Go to Pan Gesture</Text>
      </Link>
    </ContentView>
  );
}

const style = StyleSheet.create({
  square: {
    width: 100,
    height: 100,
    backgroundColor: "orange",
    borderRadius: 30,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "blue",
    borderRadius: 10,
    marginTop: 20,
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    overflow: "hidden",
    position: "absolute",
    bottom: 50,
    right: 50,
  },
  buttonLabel: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  nextRoute: {
    marginTop: 20,
    color: "blue",
    fontSize: 16,
  },
});

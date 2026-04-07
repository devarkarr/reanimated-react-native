/** @format */

import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children: React.ReactNode;
};
const ContentView = ({ children }: Props) => {
  return <SafeAreaView style={style.container}>{children}</SafeAreaView>;
};

export default ContentView;

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
});

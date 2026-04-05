/** @format */

import React from "react";
import { StyleSheet, View } from "react-native";

type Props = {
  children: React.ReactNode;
};
const ContentView = ({ children }: Props) => {
  return <View style={style.container}>{children}</View>;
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

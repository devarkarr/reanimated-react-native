/** @format */

import ContentView from "@/components/ContentView";
import ListImage from "@/components/ListImage";
import React from "react";
import { Dimensions } from "react-native";
import Animated, {
  useAnimatedRef,
  useScrollViewOffset,
} from "react-native-reanimated";

const { width: WindowWidth } = Dimensions.get("window");

const ListImageWidth = WindowWidth * 0.8;

const ItemInternalPadding = 10;
const ItemContainerWidth = ListImageWidth + ItemInternalPadding * 2;

const listPadding = (WindowWidth - ItemContainerWidth) / 2;

const ParallaxAnimation = () => {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);

  return (
    <ContentView>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        style={{
          flex: 1,
        }}
        contentContainerStyle={{
          alignItems: "center",
          paddingLeft: listPadding,
          paddingRight: listPadding,
        }}
        snapToInterval={ItemContainerWidth}
        pagingEnabled
        decelerationRate={"fast"}
      >
        {images.map((imageUrl, index) => (
          <ListImage
            index={index}
            scrollOffset={scrollOffset}
            key={imageUrl}
            imageUrl={imageUrl}
            itemWidth={ItemContainerWidth}
            imageWidth={ListImageWidth}
            style={{
              marginHorizontal: ItemInternalPadding,
            }}
          />
        ))}
      </Animated.ScrollView>
    </ContentView>
  );
};

export default ParallaxAnimation;

const images = [
  "https://i.pinimg.com/736x/28/82/16/2882167352405305b90fb73432f74b34.jpg",
  "https://i.pinimg.com/736x/49/c5/1b/49c51b3b8790427ce4751cc0ba3b2534.jpg",
  "https://i.pinimg.com/1200x/6c/f0/5b/6cf05b6ff6c054e7454b1969e87231c6.jpg",
  "https://i.pinimg.com/1200x/65/32/a5/6532a5afa2fedcc04b895adda337d69a.jpg",
  "https://i.pinimg.com/736x/55/fc/83/55fc83e9f576b771cdc81cc1c64c4cdb.jpg",
  "https://i.pinimg.com/736x/4b/21/71/4b2171c4595ae1d053e0be2fe3874db5.jpg",
  "https://i.pinimg.com/1200x/4c/b6/68/4cb668af0130adb57096dfbe7c5f9c74.jpg",
  "https://i.pinimg.com/736x/05/a7/97/05a7970c74a53b8ffa5eefac01f7758f.jpg",
];

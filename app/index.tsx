/** @format */

import ContentView from "@/components/ContentView";
import { Link } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <ContentView>
      <Text style={style.title}>Reanimate</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Link href={item.href} asChild>
            <TouchableOpacity style={style.item}>
              <Text style={style.itemLabel}>{item.label}</Text>
            </TouchableOpacity>
          </Link>
        )}
        contentContainerStyle={style.listContainer}
        keyExtractor={(item) => item.href}
      />
    </ContentView>
  );
}

const style = StyleSheet.create({
  title: {
    fontSize: 25,
    fontWeight: 600,
    marginTop: 30,
  },
  item: {
    height: 40,
    justifyContent: "center",
    backgroundColor: "lightgreen",
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "lightseagreen",
  },
  itemLabel: {
    textAlign: "center",
    color: "white",
  },
  listContainer: {
    gap: 13,
    flexDirection: "column",
    paddingVertical: 30,
  },
});

const data = [
  {
    label: "Bouncing Square",
    href: "bouncing-square",
  },
  {
    label: "Pan Gesture",
    href: "pan-gesture",
  },
  {
    label: "Spatial Tab Gesture",
    href: "spatial-tab-gesture",
  },
  {
    label: "Parallax Animation",
    href: "parallax-animation",
  },
];

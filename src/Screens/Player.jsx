import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomTab from "../Components/BottomTab";
import VideoPlayer from "../Components/VideoPlayer";

const Player = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1 }}>
        <VideoPlayer />
      </View>
      <BottomTab selected={1} />
    </SafeAreaView>
  );
};

export default Player;

const styles = StyleSheet.create({});

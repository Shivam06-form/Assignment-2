import React, { useRef, useState } from "react";
import {
  View,
  Button,
  Pressable,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Video } from "expo-av";

const Width = Dimensions.get("window").width;
const Height = Dimensions.get("window").height;

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <View style={{ flex: 1 }}>
      <Video
        ref={videoRef}
        source={{ uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" }}
        useNativeControls
        resizeMode="contain"
        style={{ width: "100%", height: "90%" }}
        isMuted={isMuted} // toggle mute
        
      />
      <Pressable
        style={styles.toggleButton}
        onPress={() => {
          toggleMute();
        }}
      >
        <Text style={styles.text}>{isMuted ? "🔇" : "🔊"}</Text>
      </Pressable>
    </View>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  toggleButton: {
    backgroundColor: "black",
    width: (Width / 100) * 15,
    height: (Width / 100) * 15,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (Width / 100) * 5,
    elevation: 10,
    bottom: (Height / 100) * 20,
    right: (Width / 100) * 5,
  },
  text: { color: "black", fontSize: (Width / 100) * 8 },
});

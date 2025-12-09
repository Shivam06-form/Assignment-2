import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";
import { Button } from "react-native";
import BottomTab from "../Components/BottomTab";
import { scheduleNotificationHandler } from "../Components/CustomNotification";

const WebViewPage = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1 }}>
        <WebView
          originWhitelist={["*"]}
          mixedContentMode="always"
          source={{ uri: "https://reactnative.dev" }}
          onLoadEnd={() => {
            console.log("PAGE FINISHED LOADING");
            scheduleNotificationHandler({
              title: "Web View",
              body: "PAGE FINISHED LOADING",
            });
          }}
        />
      </View>
      <BottomTab selected={0} />
    </SafeAreaView>
  );
};

export default WebViewPage;

const styles = StyleSheet.create({});

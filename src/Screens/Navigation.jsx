import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import WebViewPage from "./WebViewPage";
import Player from "./Player";
import { scheduleNotificationHandler } from "../Components/CustomNotification";
import * as Notifications from "expo-notifications";

const Stack = createNativeStackNavigator();

const Navigation = () => {
  useEffect(() => {
    scheduleNotificationHandler({
      title: "Player",
      body: "Click the notification to go to the Player page.",
      data: { screen: "Player", userName: "Shivam" },
    });
  });

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          statusBarHidden: false,
          statusBarBackgroundColor: "transparent",
        }}
      >
        <Stack.Screen name="WebView" component={WebViewPage} />
        <Stack.Screen name="Player" component={Player} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;

const styles = StyleSheet.create({});

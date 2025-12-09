import { useEffect } from "react";
import Navigation from "./src/Screens/Navigation";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

//////////////////// Handling Notifications //////////////////

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

if (Platform.OS === "android") {
  Notifications.setNotificationChannelAsync("default", {
    name: "Default",
    importance: Notifications.AndroidImportance.HIGH,
    sound: "default",
  });
}

/////////////////////////////////////////////////////////////////////////////

export default function App() {
  useEffect(() => {
    requestPermission();
  }, []);

  async function requestPermission() {
    const { status } = await Notifications.requestPermissionsAsync();
    console.log("Notification permission:", status);
  }

  return <Navigation />;
}

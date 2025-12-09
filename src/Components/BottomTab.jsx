import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { scheduleNotificationHandler } from "./CustomNotification";
import { useEffect } from "react";
import * as Notifications from "expo-notifications";

const Width = Dimensions.get("window").width;
const Height = Dimensions.get("window").height;

const BottomTab = ({ selected = 0 }) => {
  const list = [
    {
      name: "Web View",
      route: "WebView",
      body: "Information about React-Native",
    },
    {
      name: "Player",
      route: "Player",
      body: "Play Random videos",
    },
  ];

  const navigation = useNavigation();

  ///////////////////////////// Navigating to Player screen /////////////
  useEffect(() => {
    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const screen = response.notification.request.content.data.screen;
        if (screen) {
          navigation.navigate(screen);
        }
      });

    return () => {
      responseListener.remove();
    };
  }, []);

  //////////////////////////////////////////////////////////////////////////

  return (
    <View style={styles.bottom}>
      {list.map((item, index) => {
        return (
          <Text
            onPress={async () => {
              navigation.navigate(item.route);
              await scheduleNotificationHandler({
                title: item.name,
                body: item.body,
              });
            }}
            key={index}
            style={[
              { ...styles.text },
              { backgroundColor: selected == index ? "black" : "white" },
              { color: selected == index ? "white" : "black" },
              { elevation: selected == index ? 10 : 0 },
            ]}
          >
            {item.name}
          </Text>
        );
      })}
    </View>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  bottom: {
    justifyContent: "space-between",
    flexDirection: "row",
    // paddingTop: (Width / 100) * 2,
    padding: (Width / 100) * 0.5,
    borderWidth: (Width / 100) * 1,
    borderColor: "black",
    borderRadius: (Width / 100) * 2,
  },

  text: {
    color: "black",
    fontSize: (Width / 100) * 4,
    padding: (Width / 100) * 2,
    borderRadius: (Width / 100) * 2,
    width: "49%",
    textAlign: "center",
  },
});

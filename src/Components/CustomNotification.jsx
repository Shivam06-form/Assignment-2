import * as Notifications from "expo-notifications";

export async function scheduleNotificationHandler({
  title,
  body,
  data = { userName: "Shivam" },
}) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data: data,
    },
    trigger: { seconds: 5, channelId: "default" },
  });
}

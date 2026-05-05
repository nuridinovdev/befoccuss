export const canUseNotifications = () => {
  return typeof window !== "undefined" && "Notification" in window;
};

export const requestNotificationPermission = async () => {
  if (!canUseNotifications()) return "unsupported";

  if (Notification.permission === "granted") return "granted";

  if (Notification.permission !== "denied") {
    return await Notification.requestPermission();
  }

  return Notification.permission;
};

export const sendNotification = async ({ title, body }) => {
  const permission = await requestNotificationPermission();

  if (permission !== "granted") return false;

  new Notification(title, {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
  });

  return true;
};
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then(() => {
        console.log("✅ Service Worker registered");
      })
      .catch((error) => {
        console.error("❌ Service Worker registration failed:", error);
      });
  });
}
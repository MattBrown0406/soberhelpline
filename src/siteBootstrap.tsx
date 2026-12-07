import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style } from "@capacitor/status-bar";
import { SplashScreen } from "@capacitor/splash-screen";
import App from "./App.tsx";
import "./index.css";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import { capturePrerenderedMain } from "@/lib/prerenderedMain";

// Initialize Capacitor plugins when running as native app
const initializeApp = async () => {
  if (Capacitor.isNativePlatform()) {
    try {
      // Configure status bar for iOS
      await StatusBar.setStyle({ style: Style.Dark });

      // Hide splash screen after app is ready
      await SplashScreen.hide();
    } catch (error) {
      console.log('Capacitor plugin initialization:', error);
    }
  }
};

const root = document.getElementById("root");
if (!root) throw new Error("Page root is missing");
capturePrerenderedMain(root);
createRoot(root).render(
  <HelmetProvider>
    <AnalyticsScripts />
    <App />
  </HelmetProvider>
);

// Initialize after render
initializeApp();

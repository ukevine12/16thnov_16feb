
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";
import { useColorScheme } from "react-native";

type ThemeMode = "system" | "light" | "dark";

type ThemeSettings = {
  mode: ThemeMode;
  backgroundColor: string;
  accentColor: string;
};

type ThemeContextType = ThemeSettings & {
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  setBackgroundColor: (color: string) => void;
  setAccentColor: (color: string) => void;
};

const defaultSettings: ThemeSettings = {
  mode: "system",
  backgroundColor: "",
  accentColor: "#2563EB",
};

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const systemScheme = useColorScheme();

  const [settings, setSettings] =
    useState<ThemeSettings>(defaultSettings);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem("app-theme-settings");

        if (saved) {
          setSettings({
            ...defaultSettings,
            ...JSON.parse(saved),
          });
        }
      } catch (error) {
        console.log("Could not load theme settings:", error);
      } finally {
        setLoaded(true);
      }
    };

    loadSettings();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      "app-theme-settings",
      JSON.stringify(settings)
    ).catch((error) => {
      console.log("Could not save theme settings:", error);
    });
  }, [settings, loaded]);

  const isDark =
    settings.mode === "system"
      ? systemScheme === "dark"
      : settings.mode === "dark";

  return (
    <ThemeContext.Provider
      value={{
        ...settings,
        isDark,
        setMode: (mode) =>
          setSettings((current) => ({ ...current, mode })),
        setBackgroundColor: (backgroundColor) =>
          setSettings((current) => ({
            ...current,
            backgroundColor,
          })),
        setAccentColor: (accentColor) =>
          setSettings((current) => ({
            ...current,
            accentColor,
          })),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme must be used inside ThemeProvider"
    );
  }

  return context;
}

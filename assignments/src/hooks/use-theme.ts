
import { Colors } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

export function useTheme() {
  const { isDark, backgroundColor, accentColor } = useAppTheme();

  const theme = isDark ? "dark" : "light";

  return {
    ...Colors[theme],
    background: backgroundColor || Colors[theme].background,
    accent: accentColor,
  };
}

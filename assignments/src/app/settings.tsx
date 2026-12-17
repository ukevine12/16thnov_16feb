
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet, View } from "react-native";

const modes = [
  { label: "System", value: "system" as const },
  { label: "Light", value: "light" as const },
  { label: "Dark", value: "dark" as const },
];

export default function SettingsScreen() {
  const { mode, setMode } = useAppTheme();
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Appearance</ThemedText>

      <ThemedText style={styles.subtitle}>
        Choose how the app should look.
      </ThemedText>

      <View style={styles.options}>
        {modes.map((item) => {
          const selected = mode === item.value;

          return (
            <Pressable
              key={item.value}
              onPress={() => setMode(item.value)}
              style={[
                styles.option,
                {
                  backgroundColor: theme.backgroundElement,
                  borderColor: selected
                    ? theme.accent
                    : theme.backgroundSelected,
                  borderWidth: selected ? 2 : 1,
                },
              ]}
            >
              <ThemedText type="subtitle">
                {item.label}
              </ThemedText>

              <ThemedText style={{ color: theme.accent }}>
                {selected ? "Selected ✓" : "Select"}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  subtitle: {
    marginTop: 10,
    marginBottom: 25,
  },
  options: {
    gap: 14,
  },
  option: {
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

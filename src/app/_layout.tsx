
import { ThemeProvider } from "@/context/ThemeContext";
import { useTheme } from "@/hooks/use-theme";
import { Stack } from "expo-router";

function AppNavigator() {
  const theme = useTheme();

  return (
    <Stack
     
      screenOptions={{
        contentStyle: {
          backgroundColor: theme.background,
        },
        headerStyle: {
          backgroundColor: theme.backgroundElement,
        },
        headerTintColor: theme.text,
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      {/* <Stack.Screen name="tabs" options={{headerShown: false}}/> */}

      <Stack.Screen name="settings" options={{ title: "Settings" }} />
      <Stack.Screen name="assignment1" options={{ title: "Assignment 1" }} />
      <Stack.Screen name="assignment2" options={{ title: "Assignment 2" }} />
      <Stack.Screen name="assignment3" options={{ title: "Assignment 3" }} />
      <Stack.Screen name="assignment4" options={{ title: "Assignment 4" }} />
      <Stack.Screen name="assignment5" options={{ title: "Assignment 5" }} />
      <Stack.Screen name="assignment6" options={{ title: "Assignment 6" }} />
      <Stack.Screen name="assignment7" options={{ title: "Assignment 7" }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}

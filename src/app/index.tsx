
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { Link, router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";

const assignments = [
  { title: "Assignment 1", description: "Personal Introduction", route: "/assignment1", icon: "01" },
  { title: "Assignment 2", description: "Student Directory", route: "/assignment2", icon: "02" },
  { title: "Assignment 3", description: "Expense Calculator", route: "/assignment3", icon: "03" },
  { title: "Assignment 4", description: "Task Manager", route: "/assignment4", icon: "04" },
  { title: "Assignment 5", description: "Registration Form", route: "/assignment5", icon: "05" },
  { title: "Assignment 6", description: "Weather Interface", route: "/assignment6", icon: "06" },
  { title: "Assignment 7", description: "Shopping Application", route: "/assignment7", icon: "07" },
];

export default function HomeScreen() {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const horizontalPadding = 20;
  const gap = 14;
  const cardWidth = (width - horizontalPadding * 2 - gap) / 2;

  return (
    <ThemedView style={[styles.screen, {backgroundColor: theme.background}]}>
      <ScrollView
        style={{backgroundColor: theme.background}}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText type="title" style={styles.heading}>
          React Native Assignments
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          Click one to view the content
        </ThemedText>
        <Pressable
            onPress={() => router.push("/settings")}
            style={[
            styles.settingsButton,
            { backgroundColor: theme.accent },
           ]}
        >
          <ThemedText style={styles.settingsButtonText}>
            ⚙ Settings
          </ThemedText>
        </Pressable>

        <View style={styles.grid}>
          {assignments.map((item) => (
            <Link
              key={item.route}
              href={item.route as any}
              style={{ width: cardWidth, textDecorationLine: "none" }}
            >
              <View
                style={[
                  styles.card,
                  {
                    width: cardWidth,
                    height: cardWidth,
                    backgroundColor: theme.backgroundElement,
                    borderColor: theme.backgroundSelected,
                  },
                ]}
              >
                <View
                  style={[
                    styles.numberBox,
                    { backgroundColor: theme.accent },
                  ]}
                >
                  <ThemedText style={styles.number}>
                    {item.icon}
                  </ThemedText>
                </View>

                <ThemedText type="subtitle" style={styles.cardTitle}>
                  {item.title}
                </ThemedText>

                <ThemedText style={styles.description}>
                  {item.description}
                </ThemedText>

                <ThemedText
                  style={[styles.open, { color: theme.accent }]}
                >
                  Open assignment →
                </ThemedText>
              </View>
            </Link>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 22,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  card: {
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    justifyContent: "space-between",
    elevation: 2,
  },
  numberBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  number: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  cardTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "bold",
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
  },
  open: {
    fontSize: 12,
    fontWeight: "bold",
  },
    settingsButton: {
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  settingsButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});

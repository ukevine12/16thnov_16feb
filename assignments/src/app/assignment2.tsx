
import { useMemo, useState } from "react";
import {
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import students from "../data/students";
import { Student } from "../types/student";

export default function Assignment2() {
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter((student: Student) =>
      student.fullName.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveCount = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const renderStudent = ({ item }: { item: Student }) => (
    <View style={styles.studentCard}>
      <Image source={item.image} style={styles.avatar} />

      <View style={styles.studentInfo}>
        <Text style={styles.name}>{item.fullName}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.course}>{item.course}</Text>
      </View>

      <View
        style={[
          styles.badge,
          item.status === "Active"
            ? styles.activeBadge
            : styles.inactiveBadge,
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            item.status === "Active"
              ? styles.activeText
              : styles.inactiveText,
          ]}
        >
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Student Directory</Text>
        <Text style={styles.subtitle}>
          Manage and view all students
        </Text>
      </View>

      <View style={styles.statistics}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{students.length}</Text>
          <Text style={styles.statLabel}>Total Students</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#16A34A" }]}>
            {activeCount}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#DC2626" }]}>
            {inactiveCount}
          </Text>
          <Text style={styles.statLabel}>Inactive</Text>
        </View>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search student by name..."
        placeholderTextColor="#94A3B8"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        renderItem={renderStudent}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No students found.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7d8388",
  },
  header: {
    backgroundColor: "#9e929c",
    padding: 22,
    paddingTop: 25,
  },
  heading: {
    color: "#e1eddd",
    fontSize: 25,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#bad4f6",
    marginTop: 5,
    fontSize: 15,
  },
  statistics: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginTop: 18,
    marginBottom: 15,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    width: "31%",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
  },
  statNumber: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#1D4ED8",
  },
  statLabel: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 5,
    fontWeight: "600",
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 14,
    borderRadius: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  list: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  studentCard: {
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#DBEAFE",
  },
  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E293B",
  },
  email: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 4,
  },
  course: {
    fontSize: 11,
    color: "#475569",
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },
  activeBadge: {
    backgroundColor: "#DCFCE7",
  },
  inactiveBadge: {
    backgroundColor: "#FEE2E2",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "bold",
  },
  activeText: {
    color: "#15803D",
  },
  inactiveText: {
    color: "#B91C1C",
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 30,
    fontSize: 15,
  },
});

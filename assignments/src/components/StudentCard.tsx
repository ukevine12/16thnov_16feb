import { Image, StyleSheet, Text, View, } from "react-native";

import { Student } from "../types/student";

type Props = {
  student: Student;
};

export default function StudentCard({ student }: Props) {
  const active = student.status === "Active";

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Image
          source={student.image}
          style={styles.avatar}
          resizeMode="cover"
        />

        <View style={styles.info}>
          <Text style={styles.name}>{student.fullName}</Text>
          <Text style={styles.email}>{student.email}</Text>
        </View>

        <View style={[styles.badge, active ? styles.active : styles.inactive]}>
          <Text style={styles.badgeText}>{student.status}</Text>
        </View>
      </View>

      <Text style={styles.course}>Course: {student.course}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#DBEAFE",
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#1E293B",
  },
  email: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 15,
  },
  active: {
    backgroundColor: "#DCFCE7",
  },
  inactive: {
    backgroundColor: "#FEE2E2",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#334155",
  },
  course: {
    marginTop: 12,
    color: "#475569",
  },
});
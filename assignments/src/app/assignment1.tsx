
import { Image, ScrollView, StyleSheet, Text, View, } from "react-native";

import InfoRow from "../components/InfoRow";
import profile from "../data/profile";

export default function Assignment1() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Personal Introduction</Text>
        <Text style={styles.subtitle}>Get to know me</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/profile.jpg")}
          style={styles.profileImage}
        />

        <Text style={styles.name}>{profile.fullName}</Text>
        
        <View style={styles.details}>
          <InfoRow label="Age" value={profile.age} />
          <InfoRow label="Email" value={profile.email} />
          <InfoRow label="Profession" value={profile.profession}/>
        </View>

        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.description}>
          I am a passionate Software Engineering student interested
          in technology, programming, and building creative solutions.
          I enjoy learning new skills, solving problems, and exploring
          modern software development.
        </Text>

        <Text style={styles.sectionTitle}>My Hobbies</Text>

        {profile.hobbies.map((hobby, index) => (
          <Text key={index} style={styles.hobby}>
            • {hobby}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6f9ac5",
  },
  header: {
    backgroundColor: "#232310",
    padding: 25,
    paddingTop: 55,
  },
  heading: {
    fontSize: 25,
    color: "white",
    fontWeight: "bold",
  },
  subtitle: {
    color: "#3f679c",
    marginTop: 5,
  },
  card: {
    backgroundColor: "white",
    margin: 18,
    padding: 15,
    borderRadius: 15,

  },
  profileImage: {
    width: 130,
    height: 160,
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 15,
    backgroundColor: "#E2E8F0",
  },
  name: {
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
  },
  profession: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 5,
    marginBottom: 20,
  },
  details:{
    marginTop: 10,
   
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 22,
  },
  hobby: {
    paddingVertical: 5,
    color: "#475569",
    fontSize: 14,
  },
});

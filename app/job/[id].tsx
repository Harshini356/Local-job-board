import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useJobs } from "../context/JobsContext";


const JOBS = [
  {
    id: "1",
    title: "Shop Helper",
    company: "Sri Lakshmi Stores",
    location: "Chennai",
    contact: "9876543210",
  },
  {
    id: "2",
    title: "Delivery Boy",
    company: "FastDrop",
    location: "Coimbatore",
    contact: "9123456780",
  },
  {
    id: "3",
    title: "Tailor",
    company: "Fashion Hub",
    location: "Madurai",
    contact: "9000011111",
  },
];

export default function JobDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { jobs } = useJobs();

  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <View style={styles.container}>
        <Text>Job not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{job.title}</Text>
      <Text>Company: {job.company}</Text>
      <Text>Location: {job.location}</Text>
      <Text>Contact: {job.contact}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: "#fff",
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 15,
    },
    text: {
      fontSize: 16,
      marginBottom: 8,
    },
    button: {
      marginTop: 30,
      backgroundColor: "#2563eb",
      padding: 12,
      borderRadius: 8,
      alignItems: "center",
    },
    buttonText: {
      color: "#fff",
      fontWeight: "bold",
    },
  });
  
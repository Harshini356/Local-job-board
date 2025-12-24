import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";

import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useJobs } from "../context/JobsContext";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  contact: string;
};

const JOBS: Job[] = [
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

export default function JobsScreen() {
  const { jobs, savedJobs, toggleSaveJob } = useJobs();

  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const [visibleJobs, setVisibleJobs] = useState(jobs);
  const locations = ["All", "Chennai", "Madurai", "Coimbatore"];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchText.toLowerCase()) ||
      job.company.toLowerCase().includes(searchText.toLowerCase()) ||
      job.location.toLowerCase().includes(searchText.toLowerCase());
  
    const matchesLocation =
      selectedLocation === "All" || job.location === selectedLocation;
  
    return matchesSearch && matchesLocation;
  });
  
  
  useFocusEffect(
    useCallback(() => {
      setVisibleJobs(jobs);
    }, [jobs])
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Search jobs by title, company, or location"
        value={searchText}
        onChangeText={setSearchText}
        style={{
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 8,
          marginBottom: 12,
          borderWidth: 1,
          borderColor: "#ddd",
        }}
      />
      <View style={{ flexDirection: "row", marginBottom: 12 }}>
        {locations.map((loc) => (
          <TouchableOpacity
            key={loc}
            onPress={() => setSelectedLocation(loc)}
            style={{
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 16,
              marginRight: 8,
              backgroundColor:
                selectedLocation === loc ? "#2563eb" : "#e5e7eb",
            }}
          >
            <Text
              style={{
                color: selectedLocation === loc ? "#fff" : "#000",
                fontSize: 12,
              }}
            >
              {loc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>



      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, marginBottom: 12, backgroundColor: "#fff", borderRadius: 8 }}>
            <TouchableOpacity
              onPress={() => toggleSaveJob(item.id)}
              style={{ marginTop: 6 }}
            >
              <Text
                style={{
                  color: savedJobs.includes(item.id) ? "#dc2626" : "#2563eb",
                  fontWeight: "bold",
                }}
              >
                {savedJobs.includes(item.id) ? "Unsave" : "Save"}
              </Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.title}</Text>
            <Text>{item.company}</Text>
            <Text>{item.location}</Text>

            <TouchableOpacity
              style={{ marginTop: 8 }}
              onPress={() => router.push(`/job/${item.id}`)}
            >
              <Text style={{ color: "#2563eb" }}>View Details</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  button: {
    marginTop: 10,
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

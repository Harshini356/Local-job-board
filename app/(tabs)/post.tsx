import { useJobs } from "../context/JobsContext";
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function PostJobScreen() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const { addJob } = useJobs();


  const handleSubmit = () => {
    if (!title || !company || !location || !contact) {
      return;
    }
  
    addJob({
      id: Date.now().toString(),
      title,
      company,
      location,
      contact,
    });
  
    setTitle("");
    setCompany("");
    setLocation("");
    setContact("");

    router.replace("/(tabs)");
    Alert.alert(
      "Success",
      "Job posted successfully!",
      [{ text: "OK", onPress: () => router.back() }]
    );
  
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Post a Job</Text>

      <TextInput
        style={styles.input}
        placeholder="Job Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Company Name"
        value={company}
        onChangeText={setCompany}
      />

      <TextInput
        style={styles.input}
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
      />

      <TextInput
        style={styles.input}
        placeholder="Contact Number"
        keyboardType="phone-pad"
        value={contact}
        onChangeText={setContact}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Job</Text>
      </TouchableOpacity>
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
    input: {
      backgroundColor: "#fff",
      padding: 12,
      borderRadius: 8,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: "#ddd",
    },
    button: {
      backgroundColor: "#16a34a",
      padding: 14,
      borderRadius: 8,
      alignItems: "center",
    },
    buttonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },
  });
  
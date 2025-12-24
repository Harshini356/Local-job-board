import { View, Text, FlatList } from "react-native";
import { useJobs } from "../context/JobsContext";

export default function SavedJobsScreen() {
  const { jobs, savedJobs } = useJobs();

  const savedJobList = jobs.filter((job) =>
    savedJobs.includes(job.id)
  );

  if (savedJobList.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No saved jobs yet</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={savedJobList}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View
          style={{
            padding: 12,
            margin: 12,
            backgroundColor: "#fff",
            borderRadius: 8,
          }}
        >
          <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
          <Text>{item.company}</Text>
          <Text>{item.location}</Text>
        </View>
      )}
    />
  );
}

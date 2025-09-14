import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Index() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<
    { id: string; text: string; done: boolean }[]
  >([]);

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: task, done: false },
    ]);
    setTask("");
  };

  // Toggle task completion
  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Delete task
  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📝 To-Do List</Text>

      {/* Input field */}
      <TextInput
        style={styles.input}
        placeholder="Enter a task..."
        value={task}
        onChangeText={(text) => setTask(text)}
      />
      <Button title="Add Task" onPress={addTask} />

      {/* Task list */}
      <FlatList
        style={{ marginTop: 20, width: "100%" }}
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[
                styles.taskText,
                { textDecorationLine: item.done ? "line-through" : "none" },
              ]}
            >
              {item.text}
            </Text>
            <View style={styles.actions}>
              <Button
                title="✅"
                onPress={() => toggleTask(item.id)}
                color={item.done ? "green" : "gray"}
              />
              <Button
                title="❌"
                onPress={() => deleteTask(item.id)}
                color="red"
              />
            </View>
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
    marginTop: 50,
    backgroundColor: "#f5f5f5",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#fff",
    marginBottom: 8,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  taskText: {
    fontSize: 18,
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    gap: 5,
  },
});

import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? dark : light;

  // ADD
  const addStudent = () => {
    if (!name.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setStudents([
        ...students,
        { id: Date.now().toString(), name, active: true },
      ]);
      setName("");
      setLoading(false);
      setModalVisible(false);
    }, 500);
  };

  // DELETE (with confirmation)
  const deleteStudent = (id, studentName) => {
    const confirmMessage = `Are you sure you want to delete ${studentName}?`;

    if (Platform.OS === "web") {
      const isConfirmed = window.confirm(confirmMessage);
      if (isConfirmed) {
        setStudents((prev) => prev.filter((item) => item.id !== id));
      }
      return;
    }

    Alert.alert(
      "Delete Student",
      confirmMessage,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setStudents((prev) => prev.filter((item) => item.id !== id));
          },
        },
      ],
    );
  };

  // TOGGLE
  const toggleStatus = (id) => {
    setStudents(
      students.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item,
      ),
    );
  };

  // ITEM
  const renderItem = ({ item }) => (
    <View style={[styles.row, { backgroundColor: theme.card }]}>
      <View>
        <Text style={[styles.name, { color: theme.text }]}>🎀 {item.name}</Text>
        <Text style={{ color: theme.subText, fontSize: 13 }}>
          {item.active ? "Active" : "Inactive"}
        </Text>
      </View>

      <View style={styles.actions}>
        <Switch
          value={item.active}
          onValueChange={() => toggleStatus(item.id)}
          trackColor={{ true: "#ffb6d9" }}
          thumbColor={item.active ? "#ff69b4" : "#ccc"}
        />

        <TouchableOpacity onPress={() => deleteStudent(item.id, item.name)}>
          <Text style={styles.icon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}> 🩰𓈒⋆⑅˚Students Dashboard𓈒⋆⑅˚🩰</Text>
        <Switch
          style={styles.darkModeSwitch}
          value={darkMode}
          onValueChange={setDarkMode}
        />
      </View>

      {/* ADD BUTTON */}
      <TouchableOpacity
        style={[styles.addBtn, { backgroundColor: theme.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addText}>+ Add Student</Text>
      </TouchableOpacity>

      {/* LOADING */}
      {loading && <ActivityIndicator color="#ff69b4" />}

      {/* LIST */}
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => (
          <View style={{ height: 0.5, backgroundColor: "#ddd" }} />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: "#999", marginTop: 20 }}>
            No students yet
          </Text>
        }
      />

      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={[styles.modal, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              ✏️ Add Student
            </Text>

            <TextInput
              placeholder="Enter name"
              placeholderTextColor={theme.subText}
              value={name}
              onChangeText={setName}
              style={[
                styles.input,
                { borderColor: theme.primary, color: theme.text },
              ]}
            />

            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: theme.primary }]}
              onPress={addStudent}
            >
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ textAlign: "center", color: theme.subText }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* 🌸 LIGHT */
const light = {
  bg: "#ffe4f1",
  card: "#ffffff",
  text: "#d63384",
  subText: "#777",
  primary: "#ff69b4",
};

/* 🌙 DARK PINK */
const dark = {
  bg: "#1a0010",
  card: "#2a0018",
  text: "#ff85c1",
  subText: "#aaa",
  primary: "#ff4da6",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },

  header: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
    position: "relative",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    width: "100%",
  },

  darkModeSwitch: {
    position: "absolute",
    right: 16,
  },

  addBtn: {
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  addText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },

  row: {
    padding: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "500",
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  icon: {
    fontSize: 18,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "85%",
    padding: 20,
    borderRadius: 16,
  },

  modalTitle: {
    fontSize: 30,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  saveBtn: {
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  saveText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
});

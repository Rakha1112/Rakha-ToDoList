import React, { useState, useRef } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
} from "react-native";
import {
  Text,
  TextInput,
  Button,
  Card,
  IconButton,
  FAB,
  Snackbar,
  Divider,
  Chip,
  ProgressBar,
  Menu,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router"; // Tambahkan ini

type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  time: string;
  priority: "low" | "medium" | "high";
};

const Index = () => {
  const router = useRouter(); // Tambahkan router
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      text: "Belajar React Native",
      completed: false,
      createdAt: new Date().toLocaleDateString("id-ID"),
      time: "09:00",
      priority: "high",
    },
    {
      id: "2",
      text: "Beli bahan makanan",
      completed: true,
      createdAt: new Date().toLocaleDateString("id-ID"),
      time: "10:30",
      priority: "medium",
    },
    {
      id: "3",
      text: "Meeting dengan tim development",
      completed: false,
      createdAt: new Date().toLocaleDateString("id-ID"),
      time: "14:00",
      priority: "high",
    },
    {
      id: "4",
      text: "Membeli kebutuhan bulanan",
      completed: false,
      createdAt: new Date().toLocaleDateString("id-ID"),
      time: "16:30",
      priority: "low",
    },
    {
      id: "5",
      text: "Review kode untuk aplikasi mobile",
      completed: true,
      createdAt: new Date().toLocaleDateString("id-ID"),
      time: "19:00",
      priority: "medium",
    },
  ]);

  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  const textInputRef = useRef<any>(null);
  const flatListRef = useRef<FlatList>(null);

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      showSnackbar("Data diperbarui");
    }, 1500);
  }, []);

  const addTask = () => {
    if (newTask.trim() === "") {
      showSnackbar("Tugas tidak boleh kosong");
      return;
    }

    const now = new Date();
    const newTaskItem: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
      createdAt: now.toLocaleDateString("id-ID"),
      time: now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      priority,
    };

    setTasks([newTaskItem, ...tasks]);
    setNewTask("");
    setPriority("medium");
    showSnackbar("Tugas berhasil ditambahkan");

    flatListRef.current?.scrollToOffset({ animated: true, offset: 0 });

    setTimeout(() => {
      textInputRef.current?.focus();
    }, 100);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
    showSnackbar("Tugas berhasil dihapus");
  };

  const clearAll = () => {
    if (tasks.length === 0) {
      showSnackbar("Tidak ada tugas yang bisa dihapus");
      return;
    }
    setTasks([]);
    showSnackbar("Semua tugas berhasil dihapus");
  };

  const clearCompleted = () => {
    const completedTasks = tasks.filter((task) => task.completed);
    if (completedTasks.length === 0) {
      showSnackbar("Tidak ada tugas yang sudah selesai");
      return;
    }
    setTasks(tasks.filter((task) => !task.completed));
    showSnackbar("Tugas selesai berhasil dihapus");
  };

  const getPriorityColor = (priority: "low" | "medium" | "high") => {
    switch (priority) {
      case "high":
        return "#212121";
      case "medium":
        return "#616161";
      case "low":
        return "#9E9E9E";
      default:
        return "#757575";
    }
  };

  const getPriorityLabel = (priority: "low" | "medium" | "high") => {
    switch (priority) {
      case "high":
        return "Tinggi";
      case "medium":
        return "Sedang";
      case "low":
        return "Rendah";
      default:
        return "Sedang";
    }
  };

  // Menu actions - UPDATE INI
  const openProfile = () => {
    setMenuVisible(false);
    router.push("/profile"); // Navigasi ke profile page
  };

  const openSettings = () => {
    setMenuVisible(false);
    showSnackbar("Menu Settings dibuka");
  };

  const openAbout = () => {
    setMenuVisible(false);
    showSnackbar("To-Do List App v1.0");
  };

  const exportTasks = () => {
    setMenuVisible(false);
    showSnackbar("Tasks diexport (simulasi)");
  };

  const renderItem = ({ item }: { item: Task }) => (
    <Card style={styles.taskCard}>
      <Card.Content>
        <View style={styles.taskRow}>
          <View style={styles.taskLeft}>
            <IconButton
              icon={item.completed ? "check-circle" : "circle-outline"}
              size={24}
              onPress={() => toggleTask(item.id)}
              iconColor={item.completed ? "#424242" : "#BDBDBD"}
              style={styles.checkButton}
            />
            <View style={styles.taskContent}>
              <Text
                style={[
                  styles.taskText,
                  item.completed && styles.completedText,
                ]}
                numberOfLines={2}
              >
                {item.text}
              </Text>
              <View style={styles.taskMeta}>
                <View style={styles.timeRow}>
                  <IconButton
                    icon="clock-outline"
                    size={12}
                    iconColor="#9E9E9E"
                    style={styles.timeIcon}
                  />
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
                <Chip
                  mode="outlined"
                  style={[
                    styles.priorityChip,
                    { borderColor: getPriorityColor(item.priority) },
                  ]}
                  textStyle={[
                    styles.priorityText,
                    { color: getPriorityColor(item.priority) },
                  ]}
                >
                  {getPriorityLabel(item.priority)}
                </Chip>
              </View>
            </View>
          </View>
          <IconButton
            icon="trash-can-outline"
            size={20}
            onPress={() => deleteTask(item.id)}
            iconColor="#757575"
            style={styles.deleteButton}
          />
        </View>
      </Card.Content>
    </Card>
  );

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;
  const progress = tasks.length > 0 ? completedCount / tasks.length : 0;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        {/* Top Navigation Bar */}
        <View style={styles.navbar}>
          <View style={styles.navbarLeft}>
            <Text style={styles.navbarTitle}>To-Do List</Text>
          </View>
          <View style={styles.navbarRight}>
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <IconButton
                  icon="menu"
                  size={24}
                  onPress={() => setMenuVisible(true)}
                  iconColor="#FFFFFF"
                />
              }
              contentStyle={styles.menuContent}
            >
              <Menu.Item
                onPress={openProfile}
                title="Profile"
                leadingIcon="account"
                titleStyle={styles.menuItemTitle}
              />
              <Menu.Item
                onPress={openSettings}
                title="Settings"
                leadingIcon="cog"
                titleStyle={styles.menuItemTitle}
              />
              <Divider style={styles.menuDivider} />
              <Menu.Item
                onPress={exportTasks}
                title="Export Tasks"
                leadingIcon="export"
                titleStyle={styles.menuItemTitle}
              />
              <Menu.Item
                onPress={openAbout}
                title="About"
                leadingIcon="information"
                titleStyle={styles.menuItemTitle}
              />
            </Menu>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#212121"]}
              tintColor="#212121"
            />
          }
        >
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeTitle}>Selamat Datang!</Text>
            <Text style={styles.welcomeSubtitle}>
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </Text>
            <Chip
              icon="calendar-check"
              style={styles.dateChip}
              textStyle={styles.dateChipText}
            >
              {tasks.length} Tugas
            </Chip>
          </View>

          {/* Stats Card */}
          <View style={styles.statsCard}>
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <View style={styles.statIconBox}>
                  <IconButton
                    icon="format-list-checks"
                    size={20}
                    iconColor="#212121"
                    style={styles.statIcon}
                  />
                </View>
                <Text style={styles.statNumber}>{tasks.length}</Text>
                <Text style={styles.statLabel}>Total</Text>
              </View>
              <View style={styles.statBox}>
                <View style={[styles.statIconBox, styles.pendingBox]}>
                  <IconButton
                    icon="clock-outline"
                    size={20}
                    iconColor="#616161"
                    style={styles.statIcon}
                  />
                </View>
                <Text style={styles.statNumber}>{pendingCount}</Text>
                <Text style={styles.statLabel}>Belum</Text>
              </View>
              <View style={styles.statBox}>
                <View style={[styles.statIconBox, styles.completedBox]}>
                  <IconButton
                    icon="check-circle-outline"
                    size={20}
                    iconColor="#424242"
                    style={styles.statIcon}
                  />
                </View>
                <Text style={styles.statNumber}>{completedCount}</Text>
                <Text style={styles.statLabel}>Selesai</Text>
              </View>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>Progress Tugas</Text>
                <Text style={styles.progressPercent}>
                  {Math.round(progress * 100)}%
                </Text>
              </View>
              <ProgressBar
                progress={progress}
                color="#212121"
                style={styles.progressBar}
              />
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Aksi Cepat</Text>
            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                onPress={clearCompleted}
                style={styles.quickButton}
                icon="check-all"
                textColor="#616161"
                disabled={completedCount === 0}
                compact
              >
                Hapus Selesai
              </Button>
              <Button
                mode="outlined"
                onPress={clearAll}
                style={styles.quickButton}
                icon="delete-sweep"
                textColor="#616161"
                disabled={tasks.length === 0}
                compact
              >
                Hapus Semua
              </Button>
            </View>
          </View>

          {/* Input Section */}
          <Card style={styles.inputCard}>
            <Card.Content>
              <View style={styles.inputHeader}>
                <IconButton
                  icon="pencil-outline"
                  size={20}
                  iconColor="#212121"
                />
                <Text style={styles.inputTitle}>Tambah Tugas Baru</Text>
              </View>
              <TextInput
                ref={textInputRef}
                value={newTask}
                onChangeText={setNewTask}
                style={styles.inputField}
                mode="outlined"
                placeholder="Apa yang ingin Anda lakukan hari ini?"
                placeholderTextColor="#9E9E9E"
                multiline
                numberOfLines={3}
                outlineColor="#E0E0E0"
                activeOutlineColor="#212121"
                right={
                  newTask.length > 0 ? (
                    <TextInput.Icon
                      icon="close-circle"
                      onPress={() => setNewTask("")}
                      color="#9E9E9E"
                    />
                  ) : null
                }
              />

              <View style={styles.prioritySection}>
                <View style={styles.priorityHeader}>
                  <IconButton
                    icon="flag-outline"
                    size={16}
                    iconColor="#616161"
                  />
                  <Text style={styles.priorityLabel}>Prioritas Tugas:</Text>
                </View>
                <View style={styles.priorityButtons}>
                  {[
                    { level: "low", label: "Rendah", icon: "flag-outline" },
                    { level: "medium", label: "Sedang", icon: "flag" },
                    { level: "high", label: "Tinggi", icon: "flag-variant" },
                  ].map((item) => (
                    <Chip
                      key={item.level}
                      selected={priority === item.level}
                      onPress={() => setPriority(item.level as any)}
                      style={[
                        styles.priorityButton,
                        priority === item.level && {
                          backgroundColor: getPriorityColor(item.level as any),
                        },
                      ]}
                      textStyle={[
                        styles.priorityButtonText,
                        priority === item.level && { color: "#FFFFFF" },
                      ]}
                      icon={item.icon}
                    >
                      {item.label}
                    </Chip>
                  ))}
                </View>
              </View>

              <Button
                mode="contained"
                onPress={addTask}
                style={styles.addButton}
                labelStyle={styles.addButtonLabel}
                icon="plus"
                disabled={!newTask.trim()}
                contentStyle={styles.addButtonContent}
              >
                Simpan Tugas
              </Button>
            </Card.Content>
          </Card>

          {/* Tasks List */}
          <View style={styles.tasksContainer}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <IconButton
                  icon="format-list-bulleted"
                  size={20}
                  iconColor="#212121"
                />
                <Text style={styles.sectionTitle}>
                  Daftar Tugas ({tasks.length})
                </Text>
              </View>
              <View style={styles.taskStats}>
                <Chip
                  mode="outlined"
                  style={styles.taskCountChip}
                  textStyle={styles.taskCountText}
                >
                  {pendingCount} belum selesai
                </Chip>
              </View>
            </View>

            {tasks.length === 0 ? (
              <View style={styles.emptyState}>
                <IconButton
                  icon="notebook-outline"
                  size={80}
                  iconColor="#E0E0E0"
                  disabled
                />
                <Text style={styles.emptyTitle}>Belum ada tugas</Text>
                <Text style={styles.emptySubtitle}>
                  Mulai dengan menambahkan tugas pertama Anda
                </Text>
                <Button
                  mode="contained"
                  onPress={() => textInputRef.current?.focus()}
                  style={styles.emptyButton}
                  icon="plus"
                  contentStyle={styles.emptyButtonContent}
                >
                  Buat Tugas Pertama
                </Button>
              </View>
            ) : (
              <FlatList
                ref={flatListRef}
                data={tasks}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}
                style={styles.flatList}
                contentContainerStyle={styles.flatListContent}
                ListFooterComponent={<View style={styles.listFooter} />}
              />
            )}
          </View>
        </ScrollView>

        {/* Snackbar */}
        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={2000}
          action={{
            label: "OK",
            onPress: () => setSnackbarVisible(false),
          }}
          style={styles.snackbar}
          theme={{ colors: { onSurface: "#FFFFFF" } }}
        >
          {snackbarMessage}
        </Snackbar>

        {/* FAB */}
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => textInputRef.current?.focus()}
          color="#FFFFFF"
          size="medium"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  // Navbar Styles
  navbar: {
    backgroundColor: "#212121",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#424242",
  },
  navbarLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  navbarTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 8,
  },
  navbarRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  menuItemTitle: {
    color: "#212121",
    fontSize: 14,
    fontWeight: "500",
  },
  menuDivider: {
    marginVertical: 4,
    backgroundColor: "#F0F0F0",
  },
  // Welcome Section
  welcomeSection: {
    backgroundColor: "#212121",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  welcomeSubtitle: {
    color: "#E0E0E0",
    fontSize: 14,
    opacity: 0.9,
    marginBottom: 16,
  },
  dateChip: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  dateChipText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  // Stats Card
  statsCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statIconBox: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 4,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  pendingBox: {
    backgroundColor: "#FAFAFA",
  },
  completedBox: {
    backgroundColor: "#FAFAFA",
  },
  statIcon: {
    margin: 0,
  },
  statNumber: {
    color: "#212121",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 2,
  },
  statLabel: {
    color: "#757575",
    fontSize: 12,
    fontWeight: "500",
  },
  progressSection: {
    marginTop: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressText: {
    color: "#616161",
    fontSize: 14,
    fontWeight: "500",
  },
  progressPercent: {
    color: "#212121",
    fontSize: 14,
    fontWeight: "700",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F5F5F5",
  },
  // Quick Actions
  quickActions: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#212121",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  quickButton: {
    flex: 1,
    borderColor: "#E0E0E0",
  },
  // Input Section
  inputCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  inputHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  inputTitle: {
    color: "#212121",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },
  inputField: {
    backgroundColor: "#FFFFFF",
    marginBottom: 20,
  },
  prioritySection: {
    marginBottom: 24,
  },
  priorityHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  priorityLabel: {
    color: "#616161",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 4,
  },
  priorityButtons: {
    flexDirection: "row",
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    justifyContent: "center",
  },
  priorityButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#212121",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#212121",
  },
  addButtonContent: {
    height: 48,
  },
  addButtonLabel: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  // Tasks Section
  tasksContainer: {
    minHeight: 400,
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  taskStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  taskCountChip: {
    backgroundColor: "transparent",
    borderColor: "#E0E0E0",
  },
  taskCountText: {
    fontSize: 11,
    color: "#757575",
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkButton: {
    margin: 0,
  },
  taskContent: {
    flex: 1,
    marginLeft: 8,
  },
  taskText: {
    fontSize: 16,
    color: "#212121",
    lineHeight: 22,
    fontWeight: "500",
    marginBottom: 6,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9E9E9E",
    opacity: 0.7,
  },
  taskMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeIcon: {
    margin: 0,
    marginRight: 4,
  },
  timeText: {
    fontSize: 12,
    color: "#9E9E9E",
    fontWeight: "500",
  },
  priorityChip: {
    backgroundColor: "transparent",
    height: 24,
    borderWidth: 1,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: "700",
  },
  deleteButton: {
    margin: 0,
  },
  flatList: {
    flex: 1,
  },
  flatListContent: {
    paddingBottom: 50,
  },
  listFooter: {
    height: 80,
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: "center",
  },
  emptyTitle: {
    color: "#616161",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 16,
  },
  emptySubtitle: {
    color: "#9E9E9E",
    fontSize: 14,
    marginBottom: 24,
    textAlign: "center",
    lineHeight: 20,
  },
  emptyButton: {
    backgroundColor: "#212121",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#212121",
  },
  emptyButtonContent: {
    height: 48,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#212121",
    borderRadius: 16,
  },
  snackbar: {
    backgroundColor: "#424242",
    marginBottom: 100,
    borderRadius: 12,
    marginHorizontal: 20,
  },
});

export default Index;

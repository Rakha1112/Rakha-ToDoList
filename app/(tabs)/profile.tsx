import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import {
  Text,
  Card,
  IconButton,
  Divider,
  Button,
  List,
  Chip,
  ProgressBar,
  Avatar,
  TextInput,
  Snackbar,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

// Type untuk user profile
type UserProfile = {
  name: string;
  email: string;
  joinDate: string;
  completedTasks: number;
  totalTasks: number;
  streak: number;
  level: string;
};

const Profile = () => {
  const router = useRouter();

  // State untuk profile data
  const [userData, setUserData] = useState<UserProfile>({
    name: "John Doe",
    email: "john.doe@example.com",
    joinDate: "15 Januari 2024",
    completedTasks: 42,
    totalTasks: 78,
    streak: 7,
    level: "Intermediate",
  });

  // State untuk edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(userData.name);
  const [editEmail, setEditEmail] = useState(userData.email);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  // Settings menu items
  const settings = [
    {
      title: "Edit Profile",
      icon: "account-edit",
      description: "Ubah data pribadi",
    },
    { title: "Notifikasi", icon: "bell", description: "Pengaturan notifikasi" },
    { title: "Tampilan", icon: "palette", description: "Theme dan tampilan" },
    {
      title: "Privasi",
      icon: "shield-lock",
      description: "Pengaturan privasi",
    },
    { title: "Bantuan", icon: "help-circle", description: "Bantuan dan FAQ" },
    {
      title: "Tentang Aplikasi",
      icon: "information",
      description: "Versi 1.0.0",
    },
  ];

  const stats = [
    {
      label: "Tugas Selesai",
      value: userData.completedTasks,
      icon: "check-circle",
    },
    {
      label: "Total Tugas",
      value: userData.totalTasks,
      icon: "format-list-checkbox",
    },
    { label: "Streak", value: `${userData.streak} hari`, icon: "fire" },
    { label: "Level", value: userData.level, icon: "trophy" },
  ];

  const progress =
    userData.totalTasks > 0 ? userData.completedTasks / userData.totalTasks : 0;

  // Fungsi untuk show snackbar
  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  // Fungsi untuk handle edit
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Fungsi untuk save edit
  const handleSave = () => {
    if (!editName.trim() || !editEmail.trim()) {
      Alert.alert("Error", "Nama dan email tidak boleh kosong");
      return;
    }

    if (!editEmail.includes("@")) {
      Alert.alert("Error", "Email tidak valid");
      return;
    }

    setUserData({
      ...userData,
      name: editName.trim(),
      email: editEmail.trim(),
    });

    setIsEditing(false);
    showSnackbar("Profile berhasil diperbarui");
  };

  // Fungsi untuk cancel edit
  const handleCancel = () => {
    setEditName(userData.name);
    setEditEmail(userData.email);
    setIsEditing(false);
  };

  // Fungsi untuk handle back
  const handleBack = () => {
    if (isEditing) {
      Alert.alert(
        "Batalkan Edit?",
        "Perubahan yang belum disimpan akan hilang",
        [
          { text: "Tidak", style: "cancel" },
          { text: "Ya", onPress: () => router.back() },
        ],
      );
    } else {
      router.back();
    }
  };

  // Fungsi untuk handle logout
  const handleLogout = () => {
    Alert.alert("Logout", "Apakah Anda yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: () => {
          showSnackbar("Berhasil logout");
          setTimeout(() => router.back(), 1500);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header dengan Back Button */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <IconButton
              icon="arrow-left"
              size={24}
              onPress={handleBack}
              iconColor="#FFFFFF"
            />
            <Text style={styles.headerTitle}>Profile</Text>
          </View>
          <IconButton
            icon="cog"
            size={24}
            onPress={() => showSnackbar("Settings dibuka")}
            iconColor="#FFFFFF"
          />
        </View>

        {/* Profile Card */}
        <View style={styles.profileSection}>
          <Card style={styles.profileCard}>
            <Card.Content style={styles.profileContent}>
              {/* Avatar dan Info */}
              <View style={styles.avatarSection}>
                <View style={styles.avatarContainer}>
                  <Avatar.Text
                    size={100}
                    label={userData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                    style={styles.avatar}
                    labelStyle={styles.avatarLabel}
                  />
                </View>
                <View style={styles.userInfo}>
                  {isEditing ? (
                    <>
                      <TextInput
                        value={editName}
                        onChangeText={setEditName}
                        style={styles.editInput}
                        mode="outlined"
                        label="Nama"
                        outlineColor="#E0E0E0"
                        activeOutlineColor="#212121"
                      />
                      <TextInput
                        value={editEmail}
                        onChangeText={setEditEmail}
                        style={styles.editInput}
                        mode="outlined"
                        label="Email"
                        outlineColor="#E0E0E0"
                        activeOutlineColor="#212121"
                        keyboardType="email-address"
                      />
                    </>
                  ) : (
                    <>
                      <Text style={styles.userName}>{userData.name}</Text>
                      <Text style={styles.userEmail}>{userData.email}</Text>
                    </>
                  )}
                  <Chip
                    icon="calendar"
                    style={styles.joinChip}
                    textStyle={styles.joinChipText}
                  >
                    Bergabung {userData.joinDate}
                  </Chip>
                </View>
              </View>

              {/* Stats Grid */}
              <View style={styles.statsGrid}>
                {stats.map((stat, index) => (
                  <View key={index} style={styles.statBox}>
                    <View style={styles.statIconContainer}>
                      <IconButton
                        icon={stat.icon as any}
                        size={20}
                        iconColor="#212121"
                        style={styles.statIcon}
                      />
                    </View>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                ))}
              </View>

              {/* Progress Section */}
              <View style={styles.progressSection}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressTitle}>Progress Tugas</Text>
                  <Text style={styles.progressPercent}>
                    {Math.round(progress * 100)}%
                  </Text>
                </View>
                <ProgressBar
                  progress={progress}
                  color="#212121"
                  style={styles.progressBar}
                />
                <Text style={styles.progressText}>
                  {userData.completedTasks} dari {userData.totalTasks} tugas
                  selesai
                </Text>
              </View>

              {/* Edit/Save/Cancel Buttons */}
              <View style={styles.buttonRow}>
                {isEditing ? (
                  <>
                    <Button
                      mode="outlined"
                      onPress={handleCancel}
                      style={[styles.actionButton, styles.cancelButton]}
                      icon="close"
                      contentStyle={styles.actionButtonContent}
                    >
                      Batal
                    </Button>
                    <Button
                      mode="contained"
                      onPress={handleSave}
                      style={[styles.actionButton, styles.saveButton]}
                      icon="check"
                      contentStyle={styles.actionButtonContent}
                    >
                      Simpan
                    </Button>
                  </>
                ) : (
                  <Button
                    mode="contained"
                    onPress={handleEdit}
                    style={styles.editButton}
                    icon="pencil"
                    contentStyle={styles.editButtonContent}
                  >
                    Edit Profile
                  </Button>
                )}
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Pengaturan</Text>
          <Card style={styles.settingsCard}>
            <List.Section>
              {settings.map((item, index) => (
                <React.Fragment key={index}>
                  <List.Item
                    title={item.title}
                    description={item.description}
                    titleStyle={styles.listItemTitle}
                    descriptionStyle={styles.listItemDescription}
                    left={(props) => (
                      <List.Icon
                        {...props}
                        icon={item.icon as any}
                        color="#616161"
                      />
                    )}
                    right={(props) => (
                      <List.Icon
                        {...props}
                        icon="chevron-right"
                        color="#9E9E9E"
                      />
                    )}
                    onPress={() => {
                      if (item.title === "Edit Profile") {
                        handleEdit();
                      } else {
                        showSnackbar(`${item.title} dibuka`);
                      }
                    }}
                    style={styles.listItem}
                  />
                  {index < settings.length - 1 && (
                    <Divider style={styles.listDivider} />
                  )}
                </React.Fragment>
              ))}
            </List.Section>
          </Card>
        </View>

        {/* Achievements Section */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Pencapaian</Text>
          <View style={styles.achievementsGrid}>
            {[
              { title: "Pemula", icon: "star", achieved: true },
              { title: "Konsisten", icon: "calendar-check", achieved: true },
              {
                title: "Produktif",
                icon: "rocket",
                achieved: userData.completedTasks > 50,
              },
              {
                title: "Ahli",
                icon: "crown",
                achieved: userData.completedTasks > 100,
              },
            ].map((achievement, index) => (
              <Card key={index} style={styles.achievementCard}>
                <Card.Content style={styles.achievementContent}>
                  <IconButton
                    icon={achievement.icon as any}
                    size={32}
                    iconColor={achievement.achieved ? "#212121" : "#BDBDBD"}
                    style={styles.achievementIcon}
                  />
                  <Text
                    style={[
                      styles.achievementTitle,
                      !achievement.achieved && styles.achievementLocked,
                    ]}
                  >
                    {achievement.title}
                  </Text>
                  <Chip
                    mode={achievement.achieved ? "flat" : "outlined"}
                    style={[
                      styles.achievementChip,
                      achievement.achieved && { backgroundColor: "#F5F5F5" },
                    ]}
                    textStyle={[
                      styles.achievementChipText,
                      achievement.achieved
                        ? styles.achievementChipTextActive
                        : styles.achievementChipTextInactive,
                    ]}
                  >
                    {achievement.achieved ? "Tercapai" : "Terkunci"}
                  </Chip>
                </Card.Content>
              </Card>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Button
            mode="outlined"
            onPress={handleLogout}
            style={styles.logoutButton}
            icon="logout"
            textColor="#212121"
            contentStyle={styles.logoutButtonContent}
          >
            Keluar
          </Button>
          <Text style={styles.versionText}>To-Do List App v1.0.0</Text>
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />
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
      >
        {snackbarMessage}
      </Snackbar>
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
  // Header Styles
  header: {
    backgroundColor: "#212121",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#424242",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 8,
  },
  // Profile Section
  profileSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  profileContent: {
    paddingVertical: 24,
  },
  avatarSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  avatarContainer: {
    backgroundColor: "#F5F5F5",
    borderRadius: 50,
    padding: 2,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  avatar: {
    backgroundColor: "#EEEEEE",
  },
  avatarLabel: {
    fontSize: 36,
    fontWeight: "700",
    color: "#616161",
  },
  userInfo: {
    flex: 1,
    marginLeft: 20,
  },
  editInput: {
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#212121",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "#616161",
    marginBottom: 12,
  },
  joinChip: {
    backgroundColor: "#FAFAFA",
    alignSelf: "flex-start",
    height: 28,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  joinChipText: {
    fontSize: 11,
    color: "#757575",
  },
  // Stats Grid
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 24,
    gap: 16,
  },
  statBox: {
    width: "47%",
    backgroundColor: "#FAFAFA",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  statIconContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 4,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  statIcon: {
    margin: 0,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#212121",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#757575",
    fontWeight: "500",
    textAlign: "center",
  },
  // Progress Section
  progressSection: {
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#212121",
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: "700",
    color: "#212121",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F5F5F5",
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: "#757575",
  },
  // Button Row
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
  },
  actionButtonContent: {
    height: 48,
  },
  editButton: {
    backgroundColor: "#212121",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#212121",
    flex: 1,
  },
  editButtonContent: {
    height: 48,
  },
  saveButton: {
    backgroundColor: "#212121",
    borderColor: "#212121",
  },
  cancelButton: {
    borderColor: "#E0E0E0",
  },
  // Settings Section
  settingsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#212121",
    marginBottom: 16,
  },
  settingsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  listItemTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
  },
  listItemDescription: {
    fontSize: 12,
    color: "#757575",
  },
  listDivider: {
    marginHorizontal: 16,
    backgroundColor: "#F0F0F0",
  },
  // Achievements Section
  achievementsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  achievementCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  achievementContent: {
    padding: 16,
    alignItems: "center",
  },
  achievementIcon: {
    margin: 0,
    marginBottom: 12,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
    marginBottom: 8,
    textAlign: "center",
  },
  achievementLocked: {
    color: "#9E9E9E",
  },
  achievementChip: {
    height: 24,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  achievementChipText: {
    fontSize: 10,
    fontWeight: "600",
  },
  achievementChipTextActive: {
    color: "#212121",
  },
  achievementChipTextInactive: {
    color: "#9E9E9E",
  },
  // Logout Section
  logoutSection: {
    paddingHorizontal: 20,
    paddingTop: 32,
    alignItems: "center",
  },
  logoutButton: {
    borderColor: "#212121",
    borderRadius: 12,
    width: "100%",
    borderWidth: 1,
  },
  logoutButtonContent: {
    height: 48,
  },
  versionText: {
    fontSize: 12,
    color: "#9E9E9E",
    marginTop: 16,
    textAlign: "center",
  },
  // Spacer
  spacer: {
    height: 80,
  },
  // Snackbar
  snackbar: {
    backgroundColor: "#424242",
    marginBottom: 100,
    borderRadius: 12,
    marginHorizontal: 20,
  },
});

export default Profile;

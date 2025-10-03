// sukoonify/screens/UserProfileScreen.js
// FULLY UPDATED FILE

import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import theme from '../theme';

const StatBox = ({ icon, label, value, color }) => (
    <View style={styles.statBox}>
        <MaterialCommunityIcons name={icon} size={30} color={color} />
        <Text style={[styles.statValue, { color }]}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

const SettingItem = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7} onPress={onPress}>
        <MaterialCommunityIcons name={icon} size={24} color={theme.colors.primary} style={styles.settingIcon} />
        <Text style={styles.settingLabel}>{label}</Text>
        <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.border} />
    </TouchableOpacity>
);

export default function UserProfileScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: () => logout() }
    ]);
  };

  // Render a loading or placeholder state if user data isn't available yet
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading profile...</Text>
      </SafeAreaView>
    );
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>My Profile</Text>
            <TouchableOpacity style={styles.headerButton}>
                <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: user.profilePic }}
              style={styles.profileImage}
            />
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>

          {/* These stats can be fetched from a dedicated API endpoint in the future */}
          <View style={styles.statsCard}>
            <StatBox icon="calendar-check" label="Sessions Done" value={12} color={theme.colors.primary} />
            <StatBox icon="medal" label="Badges Earned" value={4} color={theme.colors.accent} />
            <StatBox icon="chart-bar" label="App Progress" value={`75%`} color="#228B22" />
          </View>
          
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <SettingItem icon="lock-outline" label="Change Password" />
          <SettingItem icon="bell-outline" label="Notifications" />
          <SettingItem icon="help-circle-outline" label="Support & Help" />

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
            <MaterialCommunityIcons name="logout" size={24} color="#FFFFFF" style={{ marginLeft: 10 }} />
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingHorizontal: theme.spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: theme.spacing.sm },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
  headerButton: { padding: 5 },
  editButton: { color: theme.colors.primary, fontSize: 16, fontWeight: '600' },
  profileSection: { alignItems: 'center', paddingVertical: theme.spacing.lg },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: theme.spacing.md, borderWidth: 3, borderColor: theme.colors.primary },
  userName: { fontSize: 24, fontWeight: 'bold', color: theme.colors.textDark },
  userEmail: { fontSize: 14, color: theme.colors.textMuted, marginTop: 4 },
  statsCard: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: theme.colors.cardBackground, borderRadius: 16, padding: theme.spacing.md, marginVertical: theme.spacing.lg, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 4 },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', marginTop: 5 },
  statLabel: { fontSize: 12, color: theme.colors.textLight, textAlign: 'center', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: theme.spacing.sm },
  settingItem: { flexDirection: 'row', backgroundColor: theme.colors.cardBackground, padding: theme.spacing.md, borderRadius: 12, alignItems: 'center', marginBottom: theme.spacing.sm },
  settingIcon: { marginRight: theme.spacing.md },
  settingLabel: { flex: 1, fontSize: 16, color: theme.colors.textDark },
  logoutButton: { flexDirection: 'row', backgroundColor: theme.colors.error, padding: theme.spacing.md, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: theme.spacing.lg },
  logoutButtonText: { fontSize: 18, color: '#FFFFFF', fontWeight: 'bold' },
});
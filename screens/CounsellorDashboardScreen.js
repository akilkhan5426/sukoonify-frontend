// sukoonify/screens/CounsellorDashboardScreen.js
// FULLY UPDATED AND DYNAMIC FILE

import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, StatusBar, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext'; // <-- Import AuthContext

// --- Reusable UI Components (unchanged) ---
const RequestCard = ({ item, onAccept }) => (
    <View style={styles.requestCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.sessionStudent}>{item.User?.name || 'Student'}</Text>
        <Text style={styles.sessionDate}>{new Date(item.scheduledTime).toLocaleDateString()} at {new Date(item.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
      <TouchableOpacity style={styles.acceptButton} onPress={() => onAccept(item.id)}>
        <Text style={styles.acceptButtonText}>Accept</Text>
      </TouchableOpacity>
    </View>
);

const SessionCard = ({ item }) => (
    <TouchableOpacity style={styles.sessionCard}>
      <View style={styles.sessionTimeContainer}>
        <MaterialCommunityIcons name="clock-time-four-outline" size={20} color={theme.colors.counsellor.primary} />
        <Text style={styles.sessionTime}>{new Date(item.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
      <Text style={styles.sessionStudent}>{item.User?.name || 'Student'}</Text>
      <Text style={styles.sessionDate}>{new Date(item.scheduledTime).toLocaleDateString()}</Text>
    </TouchableOpacity>
);

const ActionButton = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
        <MaterialCommunityIcons name={icon} size={28} color={theme.colors.counsellor.secondary} />
        <Text style={styles.actionButtonText}>{label}</Text>
    </TouchableOpacity>
);

export default function CounsellorDashboardScreen({ navigation }) {
    const [newRequests, setNewRequests] = useState([]);
    const [upcomingSessions, setUpcomingSessions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const isFocused = useIsFocused();
    const { user, logout } = useContext(AuthContext); // <-- Get user and logout function

    // --- REMOVED PLACEHOLDER ---
    // The ID is now taken directly from the logged-in user's context
    const counsellorId = user?.counsellor?.id;

    const fetchData = async () => {
        if (!counsellorId) {
            Alert.alert("Error", "Could not find a counsellor profile for this user.");
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        try {
            const [requestsRes, sessionsRes] = await Promise.all([
                api.get(`/sessions?counsellorId=${counsellorId}&status=requested`),
                api.get(`/sessions?counsellorId=${counsellorId}&status=scheduled`)
            ]);
            setNewRequests(requestsRes.data);
            setUpcomingSessions(sessionsRes.data);
        } catch (error) {
            console.error("Failed to fetch counsellor data:", error);
            Alert.alert("Error", "Could not load dashboard data.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isFocused && counsellorId) {
            fetchData();
        }
    }, [isFocused, counsellorId]);

    const handleAcceptRequest = async (sessionId) => {
        try {
            await api.put(`/sessions/${sessionId}`, { status: 'scheduled' });
            Alert.alert("Success", "Request accepted and moved to upcoming appointments.");
            fetchData(); // Refresh the lists
        } catch (error) {
            console.error("Failed to accept request:", error);
            Alert.alert("Error", "Could not accept the request.");
        }
    };

    // --- ADDED LOGOUT FUNCTIONALITY ---
    const handleLogout = () => {
        Alert.alert("Log Out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive", onPress: () => logout() }
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={theme.colors.counsellor.background} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Dashboard</Text>
                {/* --- UPDATED HEADER BUTTON --- */}
                <TouchableOpacity onPress={handleLogout}>
                    <MaterialCommunityIcons name="logout" size={26} color={theme.colors.textDark} />
                </TouchableOpacity>
            </View>
            {isLoading ? (
                <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.counsellor.primary} />
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.welcomeText}>Welcome back, {user?.name}!</Text>
                    
                    <Text style={styles.sectionTitle}>New Requests ({newRequests.length})</Text>
                    {newRequests.length > 0 ? (
                        <FlatList data={newRequests} renderItem={({ item }) => <RequestCard item={item} onAccept={handleAcceptRequest} />} keyExtractor={item => item.id} scrollEnabled={false} />
                    ) : ( <Text style={styles.emptyText}>No new requests.</Text> )}

                    <Text style={styles.sectionTitle}>Upcoming Appointments ({upcomingSessions.length})</Text>
                    {upcomingSessions.length > 0 ? (
                        <FlatList horizontal data={upcomingSessions} renderItem={({item}) => <SessionCard item={item} />} keyExtractor={item => item.id} showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingVertical: 10 }} />
                    ) : ( <Text style={styles.emptyText}>No upcoming appointments.</Text> )}

                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.actionsGrid}>
                        <ActionButton icon="calendar-plus" label="Set Availability" onPress={() => navigation.navigate('Availability')} />
                        <ActionButton icon="account-group-outline" label="Manage Clients" onPress={() => navigation.navigate('CounsellorClients')} />
                    </View>
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

// Stylesheet remains the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.counsellor.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: theme.colors.textDark },
  scrollContent: { paddingBottom: 40 },
  welcomeText: { fontSize: 22, fontWeight: '600', color: theme.colors.textDark, paddingHorizontal: 20, marginTop: 10, marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: 15, marginTop: 20, paddingHorizontal: 20 },
  emptyText: { paddingHorizontal: 20, color: theme.colors.textMuted, fontStyle: 'italic' },
  requestCard: { flexDirection: 'row', backgroundColor: theme.colors.counsellor.card, borderRadius: 15, padding: 15, marginHorizontal: 20, marginBottom: 10, alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 5, elevation: 4 },
  sessionStudent: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark, marginBottom: 4 },
  sessionDate: { fontSize: 14, color: theme.colors.textLight },
  acceptButton: { backgroundColor: theme.colors.counsellor.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  acceptButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  sessionCard: { backgroundColor: theme.colors.counsellor.card, borderRadius: 15, padding: 15, marginRight: 15, width: 200, justifyContent: 'space-between', borderLeftWidth: 5, borderColor: theme.colors.counsellor.primary },
  sessionTimeContainer: { flexDirection: 'row', alignItems: 'center' },
  sessionTime: { fontSize: 18, fontWeight: 'bold', color: theme.colors.counsellor.primary, marginLeft: 8 },
  actionsGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 5 },
  actionButton: { width: '48%', backgroundColor: theme.colors.counsellor.card, borderRadius: 15, padding: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 3 },
  actionButtonText: { marginTop: 10, fontSize: 14, fontWeight: '600', color: theme.colors.textDark, textAlign: 'center' },
});
// sukoonify/screens/AdminDashboardScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect, useContext } from 'react'; // <-- 1. Import useContext
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext'; // <-- 2. Import AuthContext

const StatCard = ({ label, value, icon, color }) => (
    <View style={styles.statCard}>
        <MaterialCommunityIcons name={icon} size={32} color={color} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

const ActionItem = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.actionItem} onPress={onPress}>
        <MaterialCommunityIcons name={icon} size={24} color={theme.colors.admin.primary} />
        <Text style={styles.actionLabel}>{label}</Text>
        <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.textMuted} />
    </TouchableOpacity>
);

export default function AdminDashboardScreen({ navigation }) {
    const isFocused = useIsFocused();
    const [counsellorCount, setCounsellorCount] = useState(0);
    const { logout } = useContext(AuthContext); // <-- 3. Get logout function from context

    // <-- 4. Create the logout handler function -->
    const handleLogout = () => {
        Alert.alert("Log Out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive", onPress: () => logout() }
        ]);
    };

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/counsellors');
                setCounsellorCount(data.length);
            } catch (error) {
                console.error("Failed to fetch admin stats:", error);
                Alert.alert("Error", "Could not load dashboard data.");
            }
        };

        if (isFocused) {
            fetchStats();
        }
    }, [isFocused]);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            {/* --- 5. UPDATED HEADER WITH LOGOUT BUTTON --- */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Admin Dashboard</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <MaterialCommunityIcons name="logout" size={26} color={theme.colors.admin.text} />
                </TouchableOpacity>
            </View>
            <ScrollView>
                <View style={styles.statsGrid}>
                    <StatCard label="Total Students" value="1,250" icon="account-group-outline" color={theme.colors.admin.primary} />
                    <StatCard label="Active Counsellors" value={counsellorCount} icon="account-tie-voice-outline" color="#28a745" />
                </View>

                <Text style={styles.sectionTitle}>Management Actions</Text>
                <ActionItem label="Add New Counsellor" icon="account-plus-outline" onPress={() => navigation.navigate('AdminAddCounsellor')} />
                <ActionItem label="Add New Resource" icon="plus-box-outline" onPress={() => navigation.navigate('AdminAddResource')} />
                <ActionItem label="Send Notification" icon="bell-ring-outline" onPress={() => navigation.navigate('AdminSendNotification')} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.admin.background },
    // --- 6. UPDATED HEADER STYLES ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border
    },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: theme.colors.admin.text },
    statsGrid: { flexDirection: 'row', justifyContent: 'space-between', padding: theme.spacing.lg },
    statCard: { width: '48%', backgroundColor: theme.colors.admin.white, borderRadius: 16, padding: theme.spacing.md, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 4 },
    statValue: { fontSize: 32, fontWeight: 'bold', marginVertical: 8, color: theme.colors.admin.text },
    statLabel: { fontSize: 14, color: theme.colors.textLight, textAlign: 'center' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.admin.text, paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.sm, marginTop: theme.spacing.md },
    actionItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.admin.white, padding: theme.spacing.lg, borderRadius: 12, marginHorizontal: theme.spacing.lg, marginBottom: theme.spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 3 },
    actionLabel: { flex: 1, fontSize: 16, fontWeight: '600', color: theme.colors.admin.text, marginLeft: theme.spacing.md },
});
// sukoonify/screens/PeerDashboardScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect, useContext } from 'react'; // <-- 1. Import useContext
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar, Alert } from 'react-native'; // <-- 2. Import Alert
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { communityGroups as initialGroups } from '../content/groups';
import { groupRequests } from '../content/requests'; 
import theme from '../theme';
import { AuthContext } from '../context/AuthContext'; // <-- 3. Import AuthContext

const StatCard = ({ icon, label, value, color }) => (
  <View style={styles.statCard}>
    <MaterialCommunityIcons name={icon} size={24} color={color} />
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const GroupManagementCard = ({ group, onViewChat, onManage }) => (
    <View style={styles.groupCard}>
        <TouchableOpacity style={styles.chatArea} onPress={onViewChat} activeOpacity={0.7}>
            <MaterialCommunityIcons name={group.icon} size={30} color={group.color} style={styles.groupIcon} />
            <View style={styles.groupCardDetails}>
                <Text style={styles.groupTitle}>{group.name}</Text>
                <Text style={styles.groupTopic} numberOfLines={1}>{group.topic}</Text>
            </View>
            <View style={styles.groupStats}>
                <Text style={styles.memberCount}>{`${group.currentMembers}/${group.maxMembers}`}</Text>
                <Text style={styles.memberLabel}>members</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton} onPress={onManage}>
            <MaterialCommunityIcons name="cog" size={24} color={theme.colors.textMuted} />
        </TouchableOpacity>
    </View>
);

export default function PeerDashboardScreen({ route, navigation }) {
    const [managedGroups, setManagedGroups] = useState(initialGroups);
    const { logout } = useContext(AuthContext); // <-- 4. Get logout function

    // <-- 5. Create the logout handler function -->
    const handleLogout = () => {
        Alert.alert("Log Out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive", onPress: () => logout() }
        ]);
    };

    useEffect(() => {
        if (route.params?.newGroup) {
            setManagedGroups(prevGroups => [route.params.newGroup, ...prevGroups]);
        }
    }, [route.params?.newGroup]);

    const requestCount = groupRequests.length;

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.peer.primary} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Peer Dashboard</Text>
                {/* <-- 6. Use the handleLogout function here --> */}
                <TouchableOpacity onPress={handleLogout}>
                    <MaterialCommunityIcons name="logout" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.statsContainer}>
                    <StatCard icon="account-group" label="Total Groups" value={managedGroups.length} color={theme.colors.peer.primary} />
                    <StatCard icon="account-multiple-check" label="Total Members" value="43" color={theme.colors.peer.secondary} />
                </View>

                {requestCount > 0 && (
                    <TouchableOpacity 
                        style={styles.requestsSection}
                        onPress={() => navigation.navigate('GroupRequests')}
                        activeOpacity={0.7}
                    >
                        <MaterialCommunityIcons name="bell-ring-outline" size={22} color={theme.colors.accent} />
                        <Text style={styles.requestsText}>You have {requestCount} new group requests</Text>
                        <Text style={styles.viewButton}>View</Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.sectionTitle}>Your Groups</Text>
                {managedGroups.map(group => (
                    <GroupManagementCard 
                        key={group.id} 
                        group={group} 
                        onViewChat={() => navigation.navigate('GroupChat', { group: group, userRole: 'Peer' })}
                        onManage={() => navigation.navigate('GroupManagement', { group: group })}
                    />
                ))}
            </ScrollView>
            
            <TouchableOpacity 
              style={styles.fab} 
              onPress={() => navigation.navigate('CreateGroup')}
            >
                <MaterialCommunityIcons name="plus" size={30} color="#FFFFFF" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.peer.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.peer.primary, padding: theme.spacing.md, paddingHorizontal: theme.spacing.lg, paddingTop: 20 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF' },
  scrollContent: { padding: theme.spacing.md },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing.lg },
  statCard: { width: '48%', backgroundColor: theme.colors.peer.card, borderRadius: 15, padding: theme.spacing.md, alignItems: 'center' },
  statValue: { fontSize: 28, fontWeight: 'bold', marginVertical: 4 },
  statLabel: { fontSize: 14, color: theme.colors.textLight },
  requestsSection: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF8E1', padding: theme.spacing.md, borderRadius: 12, marginBottom: theme.spacing.lg, borderWidth: 1, borderColor: '#FFECB3' },
  requestsText: { flex: 1, marginLeft: 10, fontSize: 15, color: theme.colors.textDark, fontWeight: '500' },
  viewButton: { color: theme.colors.accent, fontWeight: 'bold', fontSize: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: theme.spacing.sm },
  groupCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.peer.card, paddingLeft: theme.spacing.md, borderRadius: 12, marginBottom: theme.spacing.sm },
  chatArea: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing.md },
  groupIcon: { marginRight: theme.spacing.md },
  groupCardDetails: { flex: 1 },
  groupTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.textDark },
  groupTopic: { fontSize: 13, color: theme.colors.textMuted },
  groupStats: { alignItems: 'center', marginHorizontal: theme.spacing.md },
  memberCount: { fontSize: 16, fontWeight: 'bold', color: theme.colors.peer.secondary },
  memberLabel: { fontSize: 12, color: theme.colors.textMuted },
  manageButton: { padding: theme.spacing.md, borderLeftWidth: 1, borderLeftColor: '#eee' },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: theme.colors.peer.primary, justifyContent: 'center', alignItems: 'center', elevation: 8 },
});
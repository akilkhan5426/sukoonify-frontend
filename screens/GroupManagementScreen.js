import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { groupMembers } from '../content/members';
import theme from '../theme';

const MemberCard = ({ member, onReport, onBan }) => (
    <View style={styles.memberCard}>
        <Image source={{ uri: member.avatar }} style={styles.avatar} />
        <View style={styles.memberInfo}>
            <Text style={styles.memberName}>{member.name}</Text>
            <Text style={styles.reportCountText}>Reports: {member.reportCount}</Text>
        </View>
        <TouchableOpacity style={styles.reportButton} onPress={onReport}>
            <MaterialCommunityIcons name="flag-variant" size={20} color={theme.colors.accent} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.banButton} onPress={onBan}>
            <MaterialCommunityIcons name="cancel" size={20} color={theme.colors.error} />
        </TouchableOpacity>
    </View>
);

export default function GroupManagementScreen({ route, navigation }) {
    const { group } = route.params;
    
    const initialMembers = groupMembers[group.id] || groupMembers.default;
    const [members, setMembers] = useState(initialMembers);

    const handleReport = (memberToReport) => {
        // --- AUTO-BAN LOGIC ---
        const updatedMembers = members.map(member => {
            if (member.id === memberToReport.id) {
                const newReportCount = member.reportCount + 1;
                // Check if the new report count triggers an auto-ban
                if (newReportCount >= 3) {
                    // Use a timeout to show the ban alert *after* the report alert
                    setTimeout(() => {
                        Alert.alert('Member Auto-Banned', `${member.name} has been automatically banned after receiving 3 reports.`);
                    }, 500);
                }
                return { ...member, reportCount: newReportCount };
            }
            return member;
        });

        // Filter out any members who have been auto-banned
        const finalMembers = updatedMembers.filter(member => member.reportCount < 3);
        setMembers(finalMembers);

        Alert.alert('Report Submitted', `A report has been filed against ${memberToReport.name}.`);
    };

    const handleBan = (memberToBan) => {
        Alert.alert(`Ban ${memberToBan.name}?`, `Are you sure you want to permanently ban ${memberToBan.name}?`, [
            { text: 'Cancel', style: 'cancel' },
            { 
                text: 'Ban Member', 
                style: 'destructive', 
                onPress: () => {
                    setMembers(currentMembers => currentMembers.filter(member => member.id !== memberToBan.id));
                    console.log(`Banning ${memberToBan.name}`);
                } 
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.peer.primary} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <MaterialCommunityIcons name={group.icon} size={22} color={theme.colors.textDark} />
                    <Text style={styles.headerTitle}>{group.name}</Text>
                </View>
                <View style={{ width: 30 }} />
            </View>

            <FlatList
                data={members} 
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <MemberCard 
                        member={item}
                        onReport={() => handleReport(item)}
                        onBan={() => handleBan(item)}
                    />
                )}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={<Text style={styles.listHeader}>Group Members ({members.length})</Text>}
                ListEmptyComponent={<Text style={styles.emptyText}>There are no members in this group.</Text>}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.peer.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitleContainer: { flexDirection: 'row', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark, marginLeft: 8 },
    listContainer: { padding: theme.spacing.md },
    listHeader: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: theme.spacing.md },
    memberCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.peer.card, borderRadius: 12, padding: theme.spacing.md, marginBottom: theme.spacing.sm },
    avatar: { width: 40, height: 40, borderRadius: 20, marginRight: theme.spacing.md },
    memberInfo: { flex: 1 },
    memberName: { fontSize: 16, color: theme.colors.textDark, fontWeight: '500' },
    reportCountText: { fontSize: 12, color: theme.colors.textMuted },
    reportButton: { padding: 8, borderRadius: 20, backgroundColor: `${theme.colors.accent}20`, marginHorizontal: 4 },
    banButton: { padding: 8, borderRadius: 20, backgroundColor: `${theme.colors.error}20`, marginHorizontal: 4 },
    emptyText: { textAlign: 'center', color: theme.colors.textMuted, marginTop: 40, fontSize: 16 },
});
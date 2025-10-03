import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { communityGroups as initialGroups } from '../content/groups';
import theme from '../theme';
import Button from '../components/Button';

// --- UPDATED GroupCard COMPONENT ---
const GroupCard = ({ group, onAction, isJoined, isFull, isLocked }) => {
    
    const getButtons = () => {
        if (isJoined) {
            return (
                <>
                    <TouchableOpacity style={styles.leaveButton} onPress={() => onAction(group, 'leave')}>
                        <MaterialCommunityIcons name="logout" size={20} color={theme.colors.error} />
                    </TouchableOpacity>
                    <Button
                        title="Chat"
                        type="success"
                        onPress={() => onAction(group, 'chat')}
                        style={styles.chatButton}
                        textStyle={styles.cardButtonText}
                    />
                </>
            );
        }
        if (isFull || isLocked) {
            return (
                <Button
                    title={isFull ? "Full" : "Join"}
                    disabled={true}
                    style={[styles.cardButton, styles.disabledButton]}
                    textStyle={styles.cardButtonText}
                />
            );
        }
        return (
            <Button
                title="Join"
                onPress={() => onAction(group, 'join')}
                style={styles.cardButton}
                textStyle={styles.cardButtonText}
            />
        );
    };

    return (
        <View style={styles.card}>
            <MaterialCommunityIcons name={group.icon} size={40} color={group.color} style={styles.cardIcon} />
            <View style={styles.cardDetails}>
                <Text style={styles.cardTitle}>{group.name}</Text>
                <Text style={styles.cardTopic} numberOfLines={2}>{group.topic}</Text>
                <View style={styles.memberContainer}>
                    <MaterialCommunityIcons name="account-group" size={16} color={theme.colors.textMuted} />
                    <Text style={styles.memberCount}>{`${group.currentMembers} / ${group.maxMembers} members`}</Text>
                </View>
            </View>
            <View style={styles.buttonContainer}>
                {getButtons()}
            </View>
        </View>
    );
};


const RequestGroupCard = ({ onPress }) => (
  <TouchableOpacity style={styles.requestCard} onPress={onPress}>
    <MaterialCommunityIcons name="lightbulb-on-outline" size={30} color={theme.colors.primary} />
    <View style={styles.requestCardDetails}>
      <Text style={styles.requestCardTitle}>Don't see a group you need?</Text>
      <Text style={styles.requestCardSubtitle}>Suggest a new topic for our community.</Text>
    </View>
    <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.primary} />
  </TouchableOpacity>
);

export default function PeerSupportScreen({ navigation }) {
    const [groups, setGroups] = useState(initialGroups);
    const [joinedGroupId, setJoinedGroupId] = useState(null);
    const [cooldownInfo, setCooldownInfo] = useState({ endTime: null, lastGroupId: null });
    const [timeLeft, setTimeLeft] = useState('');
    const intervalRef = useRef(null);

    useEffect(() => {
        // ... (cooldown effect remains unchanged)
        if (cooldownInfo.endTime) {
            intervalRef.current = setInterval(() => {
                const now = Date.now();
                const remaining = cooldownInfo.endTime - now;
                if (remaining <= 0) {
                    clearInterval(intervalRef.current);
                    setCooldownInfo({ endTime: null, lastGroupId: null });
                    setTimeLeft('');
                } else {
                    const minutes = Math.floor((remaining / 1000) / 60);
                    const seconds = Math.floor((remaining / 1000) % 60);
                    setTimeLeft(`${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
                }
            }, 1000);
        }
        return () => clearInterval(intervalRef.current);
    }, [cooldownInfo.endTime]);


    const handleGroupAction = (groupToHandle, action) => {
        if (action === 'chat') {
            navigation.navigate('GroupChat', { group: groupToHandle, userRole: 'Student' });
            return;
        }

        if (action === 'leave') {
            setJoinedGroupId(null);
            setGroups(currentGroups => currentGroups.map(g => 
                g.id === groupToHandle.id ? { ...g, currentMembers: g.currentMembers - 1 } : g
            ));
            setCooldownInfo({ endTime: Date.now() + 10 * 60 * 1000, lastGroupId: groupToHandle.id });
            Alert.alert("You have left the group", `You are no longer a member of "${groupToHandle.name}".`);
            return;
        }

        if (action === 'join') {
            if (joinedGroupId !== null) {
                Alert.alert("Already in a Group", "You can only be in one group at a time.");
                return;
            }
            if (cooldownInfo.endTime && groupToHandle.id !== cooldownInfo.lastGroupId) {
                Alert.alert("Cooldown Active", `You must wait ${timeLeft} before joining a new group.`);
                return;
            }
            if (groupToHandle.currentMembers >= groupToHandle.maxMembers) {
                Alert.alert("Group Full", "This group is full.");
                return;
            }

            setJoinedGroupId(groupToHandle.id);
            setGroups(currentGroups => currentGroups.map(g => 
                g.id === groupToHandle.id ? { ...g, currentMembers: g.currentMembers + 1 } : g
            ));
            if (cooldownInfo.endTime && groupToHandle.id === cooldownInfo.lastGroupId) {
                clearInterval(intervalRef.current);
                setCooldownInfo({ endTime: null, lastGroupId: null });
                setTimeLeft('');
            }
            navigation.navigate('GroupChat', { group: groupToHandle, userRole: 'Student' });
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Peer Support</Text>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.subHeader}>Join a group to share and connect with others.</Text>
                
                <View style={styles.listSection}>
                    <Text style={styles.sectionTitle}>Available Groups</Text>
                    {groups.map(group => (
                        <GroupCard 
                            key={group.id} 
                            group={group} 
                            onAction={handleGroupAction}
                            isJoined={joinedGroupId === group.id}
                            isFull={group.currentMembers >= group.maxMembers && joinedGroupId !== group.id}
                            isLocked={cooldownInfo.endTime !== null && group.id !== cooldownInfo.lastGroupId && group.id !== joinedGroupId}
                        />
                    ))}
                </View>

                <RequestGroupCard onPress={() => navigation.navigate('RequestGroup')} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  scrollContainer: { paddingHorizontal: theme.spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.lg },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: theme.colors.textDark },
  subHeader: { fontSize: 16, color: theme.colors.textLight, marginBottom: theme.spacing.lg },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: theme.spacing.md },
  listSection: { marginBottom: theme.spacing.lg },
  card: { flexDirection: 'row', backgroundColor: theme.colors.cardBackground, paddingLeft: theme.spacing.md, borderRadius: 16, alignItems: 'center', marginBottom: theme.spacing.md, elevation: 3 },
  cardIcon: { marginRight: theme.spacing.md },
  cardDetails: { flex: 1, paddingVertical: theme.spacing.md },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: theme.colors.textDark },
  cardTopic: { fontSize: 14, color: theme.colors.textLight, marginVertical: 4 },
  memberContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  memberCount: { fontSize: 13, color: theme.colors.textMuted, marginLeft: 5 },
  buttonContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', padding: theme.spacing.sm },
  cardButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, marginVertical: 0, flexShrink: 1 },
  chatButton: { paddingLeft: 12, paddingRight: 16 },
  leaveButton: { padding: 8, marginRight: 6, borderRadius: 20, backgroundColor: `${theme.colors.error}20` },
  disabledButton: { backgroundColor: '#E0E0E0' },
  cardButtonText: { fontSize: 14 },
  requestCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E1E9DA', padding: theme.spacing.md, borderRadius: 16, marginTop: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.primary },
  requestCardDetails: { flex: 1, marginLeft: theme.spacing.md },
  requestCardTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.textDark },
  requestCardSubtitle: { fontSize: 14, color: theme.colors.textLight, marginTop: 2 },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { groupRequests } from '../content/requests';
import theme from '../theme';

const RequestCard = ({ request, onApprove, onDecline }) => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <MaterialCommunityIcons name="account-circle" size={24} color={theme.colors.textLight} />
            <Text style={styles.userName}>{request.userName}</Text>
            <Text style={styles.timestamp}>{request.timestamp}</Text>
        </View>
        <Text style={styles.topic}>Topic: {request.requestedTopic}</Text>
        <Text style={styles.reason}>{request.reason}</Text>
        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.declineButton} onPress={onDecline}>
                <Text style={styles.declineButtonText}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.approveButton} onPress={onApprove}>
                <Text style={styles.approveButtonText}>Approve</Text>
            </TouchableOpacity>
        </View>
    </View>
);


export default function GroupRequestsScreen({ navigation }) {

    const handleApprove = (request) => {
        navigation.navigate('CreateGroup', { topic: request.requestedTopic, reason: request.reason });
    };

    const handleDecline = () => {
        Alert.alert('Decline Request', 'Are you sure you want to decline this request? The student will be notified.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Decline', style: 'destructive', onPress: () => console.log('Request Declined') },
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.peer.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Group Requests</Text>
                <View style={{ width: 30 }} />
            </View>

            <FlatList
                data={groupRequests}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <RequestCard 
                        request={item} 
                        onApprove={() => handleApprove(item)} 
                        onDecline={handleDecline} 
                    />
                )}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={<Text style={styles.emptyText}>No new group requests.</Text>}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.peer.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    listContainer: { padding: theme.spacing.md },
    card: { backgroundColor: theme.colors.peer.card, borderRadius: 15, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: '#eee' },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.sm },
    userName: { flex: 1, fontSize: 16, fontWeight: 'bold', color: theme.colors.textDark, marginLeft: 8 },
    timestamp: { fontSize: 12, color: theme.colors.textMuted },
    topic: { fontSize: 15, fontWeight: '600', color: theme.colors.peer.secondary, marginBottom: 8 },
    reason: { fontSize: 14, color: theme.colors.textLight, lineHeight: 20 },
    buttonContainer: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: theme.spacing.md, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: theme.spacing.md },
    declineButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20 },
    declineButtonText: { color: theme.colors.error, fontWeight: 'bold' },
    approveButton: { backgroundColor: theme.colors.peer.primary, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, marginLeft: 10 },
    approveButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
    emptyText: { textAlign: 'center', marginTop: 50, color: theme.colors.textMuted },
});
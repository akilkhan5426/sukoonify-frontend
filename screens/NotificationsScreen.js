// sukoonify/screens/NotificationsScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';

const NotificationItem = ({ item }) => (
    <TouchableOpacity style={[styles.card, !item.isRead && styles.unreadCard]}>
        <View style={[styles.iconContainer, { backgroundColor: `${item.iconColor}30` }]}>
            <Ionicons name={item.icon || 'notifications'} size={24} color={item.iconColor} />
        </View>
        <View style={styles.textContainer}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>{item.title}</Text>
                {!item.isRead && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
);

export default function NotificationsScreen({ navigation }) {
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const isFocused = useIsFocused();

    const fetchNotifications = async () => {
        try {
            setIsLoading(true);
            const { data } = await api.get('/notifications');
            setNotifications(data);
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
            Alert.alert("Error", "Could not load notifications.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isFocused) {
            fetchNotifications();
        }
    }, [isFocused]);

    const handleMarkAllRead = async () => {
        try {
            await api.put('/notifications/mark-all-read');
            // Optimistically update the UI before refetching
            const updatedNotifications = notifications.map(n => ({ ...n, isRead: true }));
            setNotifications(updatedNotifications);
        } catch (error) {
            console.error("Failed to mark notifications as read:", error);
            Alert.alert("Error", "Could not update notifications.");
        }
    };

    return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Notifications</Text>
            <TouchableOpacity style={styles.headerButton} onPress={handleMarkAllRead}>
                <Ionicons name="checkmark-done" size={28} color={theme.colors.primary} />
            </TouchableOpacity>
        </View>

        {isLoading ? (
            <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.primary} />
        ) : (
            <FlatList
                data={notifications}
                keyExtractor={(item) => item._id} // Use _id for MongoDB documents
                renderItem={({ item }) => <NotificationItem item={item} />}
                contentContainerStyle={styles.listContainer}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                ListEmptyComponent={<Text style={styles.emptyText}>You have no new notifications.</Text>}
            />
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    headerButton: { padding: 8 },
    listContainer: { padding: theme.spacing.lg },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.cardBackground, padding: theme.spacing.md, borderRadius: 16 },
    unreadCard: { backgroundColor: '#E1E9DA', borderWidth: 1, borderColor: theme.colors.primary },
    iconContainer: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginRight: theme.spacing.md },
    textContainer: { flex: 1 },
    titleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    title: { fontSize: 16, fontWeight: 'bold', color: theme.colors.textDark },
    unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.primary, marginLeft: theme.spacing.sm },
    body: { fontSize: 14, color: theme.colors.textLight, lineHeight: 20 },
    time: { fontSize: 12, color: theme.colors.textMuted, alignSelf: 'flex-start', marginLeft: theme.spacing.sm },
    separator: { height: theme.spacing.md },
    emptyText: { textAlign: 'center', color: theme.colors.textMuted, marginTop: 50, fontSize: 16 }
});
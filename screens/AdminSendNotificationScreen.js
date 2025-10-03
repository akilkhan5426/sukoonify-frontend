// sukoonify/screens/AdminSendNotificationScreen.js
// FULLY UPDATED FILE

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import api from '../services/api';
import Button from '../components/Button';
import theme from '../theme';

export default function AdminSendNotificationScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!title || !body) {
            Alert.alert("Error", "Please provide a title and body for the notification.");
            return;
        }
        setIsLoading(true);
        try {
            await api.post('/notifications', { title, body, iconColor: theme.colors.admin.primary });
            Alert.alert("Success", "Notification has been sent to all users.");
            navigation.goBack();
        } catch (error) {
            console.error("Failed to send notification:", error.response?.data);
            Alert.alert("Error", "Could not send the notification.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.admin.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Send Notification</Text>
                <View style={{width: 30}} />
            </View>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Notification Title</Text>
                <TextInput style={styles.input} placeholder="e.g., Campus Event Reminder" value={title} onChangeText={setTitle} />

                <Text style={styles.label}>Notification Body</Text>
                <TextInput style={[styles.input, styles.textArea]} placeholder="Enter the main message..." value={body} onChangeText={setBody} multiline />

                <Button title={isLoading ? "Sending..." : "Send to All Students"} onPress={handleSend} disabled={isLoading} style={{marginTop: 20}} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.admin.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.admin.text },
    content: { padding: theme.spacing.lg },
    label: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark, marginBottom: theme.spacing.sm, marginTop: theme.spacing.md },
    input: { backgroundColor: theme.colors.admin.white, padding: theme.spacing.md, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: theme.colors.border },
    textArea: { height: 150, textAlignVertical: 'top' }
});
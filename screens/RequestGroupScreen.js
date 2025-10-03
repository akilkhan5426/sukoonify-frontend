import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import Button from '../components/Button';

export default function RequestGroupScreen({ navigation }) {
    const [topic, setTopic] = React.useState('');
    const [reason, setReason] = React.useState('');

    const handleSubmitRequest = () => {
        if (!topic.trim() || !reason.trim()) {
            Alert.alert('Incomplete Form', 'Please suggest a topic and provide a reason for your request.');
            return;
        }
        // In a real app, this would send the data to your backend.
        // For now, we show a confirmation and navigate back.
        Alert.alert(
            'Request Submitted',
            'Thank you! Your request has been sent to the peer supporters for review.',
            // --- THIS IS THE FIX ---
            // The extra brackets have been removed.
            [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Request a New Group</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Ionicons name="help-buoy-outline" size={60} color={theme.colors.primary} style={styles.iconHeader} />
                <Text style={styles.title}>Can't Find What You Need?</Text>
                <Text style={styles.subtitle}>Let us know what kind of support group you'd like to see. Your feedback helps us grow our community.</Text>

                <Text style={styles.label}>Suggested Topic</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., Coping with Exam Stress"
                    placeholderTextColor={theme.colors.textMuted}
                    value={topic}
                    onChangeText={setTopic}
                />

                <Text style={styles.label}>Why would this group be helpful?</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Share a brief reason for your suggestion..."
                    placeholderTextColor={theme.colors.textMuted}
                    value={reason}
                    onChangeText={setReason}
                    multiline
                />
                
                <Button
                    title="Submit Request"
                    onPress={handleSubmitRequest}
                    style={styles.submitButton}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    scrollContent: { padding: theme.spacing.lg, alignItems: 'center' },
    iconHeader: { marginBottom: theme.spacing.sm },
    title: { fontSize: 22, fontWeight: 'bold', color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.sm },
    subtitle: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginBottom: theme.spacing.xl },
    label: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark, marginBottom: theme.spacing.sm, alignSelf: 'flex-start' },
    input: { width: '100%', backgroundColor: theme.colors.cardBackground, borderRadius: 12, padding: 15, fontSize: 16, borderWidth: 1, borderColor: theme.colors.border, marginBottom: theme.spacing.md },
    textArea: { height: 120, textAlignVertical: 'top' },
    submitButton: { marginTop: theme.spacing.md, width: '100%' },
});
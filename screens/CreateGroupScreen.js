import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme';
import Button from '../components/Button';

// Mock data for icon selection
const groupIcons = [
    { name: 'school', color: '#FF8C00' },
    { name: 'sleep', color: '#4682B4' },
    { name: 'account-off', color: '#228B22' },
    { name: 'lightbulb-on', color: '#4B0082' },
    { name: 'briefcase', color: '#8B4513' },
    { name: 'heart-pulse', color: '#C71585' },
    { name: 'account-multiple', color: '#008080' },
    { name: 'meditation', color: '#9932CC' },
];

export default function CreateGroupScreen({ navigation }) {
    const [groupName, setGroupName] = useState('');
    const [groupTopic, setGroupTopic] = useState('');
    const [selectedIcon, setSelectedIcon] = useState(groupIcons[0]);

    const handleCreateGroup = () => {
        if (!groupName.trim() || !groupTopic.trim()) {
            Alert.alert('Incomplete Form', 'Please fill out both the group name and topic.');
            return;
        }
        
        // --- THIS IS THE NEW LOGIC ---
        // 1. Create a new group object with all the required properties
        const newGroup = {
            id: Date.now(), // Use timestamp for a unique ID
            name: groupName,
            topic: groupTopic,
            icon: selectedIcon.name,
            color: selectedIcon.color,
            currentMembers: 1, // Start with 1 member (the creator)
            maxMembers: 15,
        };

        // 2. Navigate back to the dashboard and pass the new group as a parameter
        navigation.navigate('PeerDashboard', { newGroup: newGroup });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.peer.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create New Group</Text>
                <View style={{ width: 30 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.label}>Group Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., Exam Warriors"
                    placeholderTextColor={theme.colors.textMuted}
                    value={groupName}
                    onChangeText={setGroupName}
                />

                <Text style={styles.label}>Group Topic</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Describe the main purpose of this group..."
                    placeholderTextColor={theme.colors.textMuted}
                    value={groupTopic}
                    onChangeText={setGroupTopic}
                    multiline
                />

                <Text style={styles.label}>Select an Icon</Text>
                <View style={styles.iconSelectionContainer}>
                    {groupIcons.map((icon) => (
                        <TouchableOpacity
                            key={icon.name}
                            style={[
                                styles.iconWrapper,
                                selectedIcon.name === icon.name && styles.iconWrapperSelected
                            ]}
                            onPress={() => setSelectedIcon(icon)}
                        >
                            <MaterialCommunityIcons name={icon.name} size={30} color={icon.color} />
                        </TouchableOpacity>
                    ))}
                </View>
                
                <Button
                    title="Create Group"
                    onPress={handleCreateGroup}
                    style={styles.createButton}
                    textStyle={styles.createButtonText}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.peer.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: '#eee' },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    scrollContent: { padding: theme.spacing.lg },
    label: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark, marginBottom: theme.spacing.sm, marginTop: theme.spacing.md },
    input: { backgroundColor: theme.colors.peer.card, borderRadius: 12, padding: 15, fontSize: 16, borderWidth: 1, borderColor: '#eee' },
    textArea: { height: 100, textAlignVertical: 'top' },
    iconSelectionContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', marginTop: 10 },
    iconWrapper: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', margin: 8, backgroundColor: theme.colors.peer.card, borderWidth: 2, borderColor: 'transparent' },
    iconWrapperSelected: { borderColor: theme.colors.peer.primary },
    createButton: { marginTop: theme.spacing.xl, backgroundColor: theme.colors.peer.primary },
    createButtonText: { color: '#FFFFFF' },
});
// sukoonify/screens/AdminAddCounsellorScreen.js
// FULLY UPDATED FILE

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import api from '../services/api';
import Button from '../components/Button';
import theme from '../theme';

export default function AdminAddCounsellorScreen({ navigation }) {
    const [name, setName] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [bio, setBio] = useState('');
    const [email, setEmail] = useState(''); // <-- 1. Add email state
    const [password, setPassword] = useState(''); // <-- 2. Add password state
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        // <-- 3. Update validation -->
        if (!name || !specialization || !email || !password) {
            Alert.alert("Error", "Please fill in all fields, including email and password.");
            return;
        }
        setIsLoading(true);
        try {
            // <-- 4. Send all fields to the backend -->
            await api.post('/counsellors', { name, specialization, bio, email, password });
            Alert.alert("Success", "Counsellor account has been created successfully.");
            navigation.goBack();
        } catch (error) {
            console.error("Failed to add counsellor:", error.response?.data);
            // Show specific error message from backend if available
            const errorMessage = error.response?.data?.message || "Could not add the counsellor. Please try again.";
            Alert.alert("Error", errorMessage);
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
                <Text style={styles.headerTitle}>Add New Counsellor</Text>
                <View style={{width: 30}} />
            </View>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Counsellor Full Name</Text>
                <TextInput style={styles.input} placeholder="e.g., Dr. Jane Doe" value={name} onChangeText={setName} />

                <Text style={styles.label}>Specialization</Text>
                <TextInput style={styles.input} placeholder="e.g., Cognitive Behavioral Therapy" value={specialization} onChangeText={setSpecialization} />

                {/* --- 5. ADDED NEW INPUT FIELDS --- */}
                <Text style={styles.label}>Login Email</Text>
                <TextInput style={styles.input} placeholder="e.g., jane.doe@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

                <Text style={styles.label}>Temporary Password</Text>
                <TextInput style={styles.input} placeholder="Enter a secure password" value={password} onChangeText={setPassword} secureTextEntry />
                
                <Text style={styles.label}>Bio</Text>
                <TextInput style={[styles.input, styles.textArea]} placeholder="A short bio about the counsellor..." value={bio} onChangeText={setBio} multiline />

                <Button title={isLoading ? "Saving..." : "Create Counsellor Account"} onPress={handleSave} disabled={isLoading} style={{marginTop: 20}} />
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
    textArea: { height: 120, textAlignVertical: 'top' }
});
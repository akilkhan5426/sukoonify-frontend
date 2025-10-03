import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme';

export default function CounsellorNotificationsScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.counsellor.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Send Notifications</Text>
                <View style={{width: 30}} />
            </View>
            <View style={styles.content}>
                <Text style={styles.placeholderText}>Coming Soon</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.counsellor.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    placeholderText: { fontSize: 22, color: theme.colors.textMuted },
});
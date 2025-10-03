import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme';

export default function AdminReportsScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.admin.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>View Reports</Text>
                <View style={{width: 30}} />
            </View>
            <View style={styles.content}>
                <MaterialCommunityIcons name="chart-bar" size={80} color={theme.colors.admin.primary} />
                <Text style={styles.placeholderText}>Reports Screen</Text>
                <Text style={styles.placeholderSubtext}>Analytics and user data reports will be displayed here.</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.admin.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.admin.text },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.lg },
    placeholderText: { fontSize: 22, fontWeight: 'bold', color: theme.colors.admin.text, marginTop: theme.spacing.md },
    placeholderSubtext: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginTop: theme.spacing.sm },
});
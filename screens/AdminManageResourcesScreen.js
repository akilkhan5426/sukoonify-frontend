// sukoonify/screens/AdminManageResourcesScreen.js
// --- NEW FILE ---

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';

export default function AdminManageResourcesScreen({ navigation }) {
    const isFocused = useIsFocused();
    const [resources, setResources] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchResources = async () => {
        try {
            setIsLoading(true);
            const { data } = await api.get('/resources');
            setResources(data);
        } catch (error) {
            console.error("Failed to fetch resources:", error);
            Alert.alert("Error", "Could not load resources.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isFocused) {
            fetchResources();
        }
    }, [isFocused]);

    const handleDelete = (resourceId) => {
        Alert.alert(
            "Delete Resource",
            "Are you sure you want to delete this resource? This cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await api.delete(`/resources/${resourceId}`);
                            Alert.alert("Success", "Resource deleted.");
                            // Refresh the list
                            fetchResources();
                        } catch (error) {
                            console.error("Failed to delete resource:", error);
                            Alert.alert("Error", "Could not delete the resource.");
                        }
                    },
                },
            ]
        );
    };

    const renderResourceItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardDetails}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardMeta}>{item.category} • {item.type}</Text>
            </View>
            <View style={styles.cardActions}>
                <TouchableOpacity onPress={() => navigation.navigate('AdminAddResource', { resource: item })}>
                    <MaterialCommunityIcons name="pencil-outline" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={{ marginLeft: 16 }} onPress={() => handleDelete(item._id)}>
                    <MaterialCommunityIcons name="trash-can-outline" size={24} color={theme.colors.danger} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.admin.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manage Resources</Text>
                <TouchableOpacity onPress={() => navigation.navigate('AdminAddResource')}>
                    <MaterialCommunityIcons name="plus-circle-outline" size={28} color={theme.colors.admin.primary} />
                </TouchableOpacity>
            </View>
            {isLoading ? (
                <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.primary} />
            ) : (
                <FlatList
                    data={resources}
                    renderItem={renderResourceItem}
                    keyExtractor={item => item._id}
                    contentContainerStyle={styles.listContainer}
                    ListEmptyComponent={<Text style={styles.emptyText}>No resources found. Add one to get started.</Text>}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.admin.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.admin.text },
    listContainer: { padding: theme.spacing.md },
    card: { flexDirection: 'row', backgroundColor: theme.colors.white, padding: theme.spacing.md, borderRadius: 12, marginBottom: theme.spacing.md, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
    cardDetails: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark },
    cardMeta: { color: theme.colors.textLight, marginTop: 4 },
    cardActions: { flexDirection: 'row' },
    emptyText: { textAlign: 'center', marginTop: 50, color: theme.colors.textLight },
});
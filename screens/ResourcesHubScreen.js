// sukoonify/screens/ResourcesHubScreen.js
// --- FINAL UPDATED FILE ---

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';

// Helper function to group flat data into categories
const groupResourcesByCategory = (resources) => {
  if (!resources) return [];
  const grouped = resources.reduce((acc, resource) => {
    const { category } = resource;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(resource);
    return acc;
  }, {});

  return Object.keys(grouped).map(categoryTitle => ({
    title: categoryTitle,
    data: grouped[categoryTitle],
  }));
};

const ResourceCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.8}>
    <View style={[styles.iconContainer, { backgroundColor: `${theme.colors.primary}20` }]}>
      {/* Assuming the 'type' maps to an icon name for now */}
      <Ionicons name={item.type === 'video' ? 'videocam-outline' : 'book-outline'} size={28} color={theme.colors.primary} />
    </View>
    <View style={styles.cardDetails}>
      <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
      <View style={styles.cardMeta}>
        <Text style={[styles.cardType, { color: theme.colors.primary }]}>{item.type}</Text>
        {item.duration && <Text style={styles.cardDuration}>• {item.duration}</Text>}
      </View>
    </View>
    <Ionicons name="chevron-forward" size={24} color={theme.colors.textMuted} />
  </TouchableOpacity>
);

export default function ResourcesHubScreen({ navigation }) {
  const isFocused = useIsFocused();
  const [resourceCategories, setResourceCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setIsLoading(true);
        const { data } = await api.get('/resources');
        const groupedData = groupResourcesByCategory(data);
        setResourceCategories(groupedData);
      } catch (error) {
        console.error("Failed to fetch resources:", error);
        Alert.alert("Error", "Could not load resources.");
      } finally {
        setIsLoading(false);
      }
    };

    if (isFocused) {
      fetchResources();
    }
  }, [isFocused]);

  const handleResourcePress = (item) => {
    // This is the only change: replacing console.log with navigation
    navigation.navigate('ResourceDetail', { resource: item });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Resources Hub</Text>
        </View>
        {isLoading ? (
            <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.primary} />
        ) : (
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.subHeader}>Curated tools and guides to support your wellness journey.</Text>
                {resourceCategories.map((category, index) => (
                    <View key={index} style={styles.categorySection}>
                        <Text style={styles.sectionTitle}>{category.title}</Text>
                        {category.data.map(item => (
                            <ResourceCard
                                key={item._id} // Use _id for MongoDB documents
                                item={item}
                                onPress={handleResourcePress}
                            />
                        ))}
                    </View>
                ))}
            </ScrollView>
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    scrollContainer: { paddingHorizontal: theme.spacing.lg, paddingBottom: 20 },
    header: { justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.lg, paddingBottom: 0 },
    headerTitle: { fontSize: 22, fontWeight: 'bold', color: theme.colors.textDark },
    subHeader: { fontSize: 16, textAlign: 'center', color: theme.colors.textLight, marginBottom: theme.spacing.lg },
    categorySection: { marginBottom: theme.spacing.lg },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginBottom: theme.spacing.md },
    card: { flexDirection: 'row', backgroundColor: theme.colors.cardBackground, padding: theme.spacing.md, borderRadius: 16, alignItems: 'center', marginBottom: theme.spacing.sm, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 2 },
    iconContainer: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: theme.spacing.md },
    cardDetails: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark },
    cardMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    cardType: { textTransform: 'capitalize', fontWeight: 'bold' },
    cardDuration: { marginLeft: 8, color: theme.colors.textMuted },
});
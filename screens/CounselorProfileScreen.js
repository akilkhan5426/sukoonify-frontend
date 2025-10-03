// sukoonify/screens/CounselorProfileScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import Button from '../components/Button';
import theme from '../theme';

export default function CounselorProfileScreen({ route, navigation }) {
  const { counselorId } = route.params;
  const [counselor, setCounselor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCounselor = async () => {
      try {
        setIsLoading(true);
        const { data } = await api.get(`/counsellors/${counselorId}`);
        setCounselor(data);
      } catch (error) {
        console.error("Failed to fetch counsellor profile:", error);
        Alert.alert("Error", "Could not load counsellor profile.", [{ text: "OK", onPress: () => navigation.goBack() }]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCounselor();
  }, [counselorId]);

  if (isLoading || !counselor) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="chevron-back" size={24} color={theme.colors.textDark} />
      </TouchableOpacity>
      <ScrollView>
        <View style={styles.header}>
            <Image source={{ uri: counselor.profilePic }} style={styles.avatar} />
        </View>
        <View style={styles.content}>
          <Text style={styles.name}>{counselor.name}</Text>
          <Text style={styles.specialization}>{counselor.specialization}</Text>
          {/* For now, rating is hardcoded as it's not in our model yet */}
          <View style={styles.rating}>
            <Ionicons name="star" size={20} color="#FFC107" />
            <Text style={styles.ratingText}>4.9 (128 reviews)</Text>
          </View>
          <Text style={styles.bio}>{counselor.bio}</Text>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate('Chat', { counselorName: counselor.name })}>
            <Ionicons name="chatbubble-ellipses-outline" size={28} color={theme.colors.primary} />
        </TouchableOpacity>
        <Button 
          title="Book a Session" 
          onPress={() => navigation.navigate('BookingFlow', { counselorId: counselor.id })}
          style={styles.bookButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  backButton: { position: 'absolute', top: 60, left: 20, zIndex: 1, backgroundColor: theme.colors.cardBackground, borderRadius: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  header: { alignItems: 'center', padding: theme.spacing.lg, paddingTop: 100 },
  avatar: { width: 150, height: 150, borderRadius: 75, backgroundColor: '#E1E9DA', borderWidth: 4, borderColor: theme.colors.cardBackground },
  content: { paddingHorizontal: theme.spacing.lg, paddingBottom: 20 },
  name: { fontSize: 28, fontWeight: 'bold', color: theme.colors.textDark, textAlign: 'center' },
  specialization: { fontSize: 18, color: theme.colors.primary, marginVertical: 4, fontWeight: '600', textAlign: 'center' },
  rating: { flexDirection: 'row', alignItems: 'center', marginVertical: theme.spacing.sm, justifyContent: 'center' },
  ratingText: { marginLeft: 8, fontSize: 16, color: theme.colors.textMuted },
  bio: { fontSize: 16, color: theme.colors.textLight, lineHeight: 24, marginTop: theme.spacing.md, textAlign: 'center' },
  footer: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.border },
  chatButton: { borderWidth: 2, borderColor: theme.colors.border, borderRadius: 16, width: 58, height: 58, justifyContent: 'center', alignItems: 'center' },
  bookButton: { flex: 1, marginLeft: theme.spacing.md, marginVertical: 0, paddingVertical: 18, borderRadius: 16 },
});
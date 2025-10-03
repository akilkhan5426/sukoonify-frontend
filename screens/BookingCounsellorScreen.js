// sukoonify/screens/BookingCounsellorScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import api from '../services/api';
import theme from '../theme';

const CounselorCard = ({ counselor, onViewProfile, onBookNow }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Image source={{ uri: counselor.profilePic }} style={styles.avatar} />
      <View style={{flex: 1}}>
        <Text style={styles.counselorName}>{counselor.name}</Text>
        <Text style={styles.counselorTitle}>{counselor.specialization}</Text>
      </View>
    </View>
    <View style={styles.cardFooter}>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => onViewProfile(counselor.id)}>
        <Text style={styles.secondaryButtonText}>View Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.primaryButton} onPress={() => onBookNow(counselor.id)}>
        <Text style={styles.primaryButtonText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default function BookingCounsellorScreen({ navigation }) {
  const isFocused = useIsFocused();
  const [counselorsList, setCounselorsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCounselors = async () => {
      try {
        setIsLoading(true);
        const { data } = await api.get('/counsellors');
        setCounselorsList(data);
      } catch (error) {
        console.error("Failed to fetch counsellors:", error);
        Alert.alert("Error", "Could not load counsellors.");
      } finally {
        setIsLoading(false);
      }
    };
    if (isFocused) {
      fetchCounselors();
    }
  }, [isFocused]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Find a Counsellor</Text>
        </View>
        <ActivityIndicator style={{ flex: 1 }} size="large" color={theme.colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Find a Counsellor</Text>
        </View>
        <FlatList
            data={counselorsList}
            renderItem={({ item }) => (
                <CounselorCard
                    counselor={item}
                    onViewProfile={(counselorId) => navigation.navigate('CounselorProfile', { counselorId })}
                    onBookNow={(counselorId) => navigation.navigate('BookingFlow', { counselorId })}
                />
            )}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContainer}
        />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { padding: theme.spacing.lg, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitle: { fontSize: 22, fontWeight: 'bold', color: theme.colors.textDark },
    listContainer: { padding: theme.spacing.md },
    card: { backgroundColor: theme.colors.cardBackground, borderRadius: 20, padding: theme.spacing.md, marginBottom: theme.spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4, borderWidth: 1, borderColor: theme.colors.border },
    cardHeader: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border, paddingBottom: theme.spacing.md },
    avatar: { width: 50, height: 50, borderRadius: 25, marginRight: theme.spacing.md },
    counselorName: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark },
    counselorTitle: { fontSize: 14, color: theme.colors.textLight },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: theme.spacing.md },
    secondaryButton: { flex: 1, borderRadius: 12, paddingVertical: 14, alignItems: 'center', backgroundColor: theme.colors.cardBackground, marginRight: 8, borderWidth: 1.5, borderColor: theme.colors.border },
    secondaryButtonText: { color: theme.colors.textDark, fontWeight: 'bold' },
    primaryButton: { flex: 1, borderRadius: 12, paddingVertical: 14, alignItems: 'center', backgroundColor: theme.colors.primary, marginLeft: 8 },
    primaryButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
});
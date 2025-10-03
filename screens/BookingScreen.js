// sukoonify/screens/BookingScreen.js
// FULLY UPDATED FILE

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import Button from '../components/Button';
import theme from '../theme';

const Calendar = ({ selectedDate, onSelectDate }) => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const monthName = "October 2025";
    return (
        <View style={styles.calendarContainer}>
            <Text style={styles.monthTitle}>{monthName}</Text>
            <View style={styles.daysGrid}>
                {days.map(day => (
                    <TouchableOpacity key={day} style={[styles.dayCell, selectedDate.getDate() === day && styles.dayCellSelected]} onPress={() => onSelectDate(new Date(selectedDate.setDate(day)))}>
                        <Text style={[styles.dayText, selectedDate.getDate() === day && styles.dayTextSelected]}>{day}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

export default function BookingScreen({ route, navigation }) {
  const { counselorId } = route.params;
  const [counselor, setCounselor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [sessionType, setSessionType] = useState('video');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCounselor = async () => {
      try {
        const { data } = await api.get(`/counsellors/${counselorId}`);
        setCounselor(data);
      } catch (error) {
        Alert.alert("Error", "Could not load counsellor details.");
      }
    };
    fetchCounselor();
  }, [counselorId]);

  const handleBooking = async () => {
    if (!selectedTime) {
      Alert.alert('Incomplete Selection', 'Please select a time slot to continue.');
      return;
    }
    setIsLoading(true);
    try {
      const [hourStr, minuteStr] = selectedTime.split(/:| /);
      const isPM = selectedTime.includes('PM');
      let hour = parseInt(hourStr, 10);
      if (isPM && hour !== 12) hour += 12;
      if (!isPM && hour === 12) hour = 0; // Midnight case

      const scheduledTime = new Date(selectedDate);
      scheduledTime.setHours(hour, parseInt(minuteStr, 10), 0, 0);

      await api.post('/sessions', {
        counsellorId,
        scheduledTime: scheduledTime.toISOString(),
      });

      Alert.alert('Booking Confirmed!', `Your ${sessionType} session with ${counselor.name} on ${selectedDate.toDateString()} at ${selectedTime} has been booked.`);
      navigation.goBack();
    } catch (error) {
      console.error("Booking failed:", error.response?.data);
      Alert.alert("Booking Failed", "Could not complete your booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="chevron-back" size={28} color={theme.colors.textDark} /></TouchableOpacity>
            <Text style={styles.headerTitle}>Book Session</Text>
            <View style={{width: 28}}/>
        </View>

        <ScrollView>
            <Text style={styles.sectionTitle}>Select Session Type</Text>
            <View style={styles.sessionTypeContainer}>
                <TouchableOpacity style={[styles.sessionTypeChip, sessionType === 'video' && styles.sessionTypeSelected]} onPress={() => setSessionType('video')}>
                    <Ionicons name="videocam-outline" size={20} color={sessionType === 'video' ? '#FFFFFF' : theme.colors.textDark}/>
                    <Text style={[styles.sessionTypeText, sessionType === 'video' && styles.sessionTypeTextSelected]}>Video Call</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.sessionTypeChip, sessionType === 'chat' && styles.sessionTypeSelected]} onPress={() => setSessionType('chat')}>
                    <Ionicons name="chatbubbles-outline" size={20} color={sessionType === 'chat' ? '#FFFFFF' : theme.colors.textDark}/>
                    <Text style={[styles.sessionTypeText, sessionType === 'chat' && styles.sessionTypeTextSelected]}>Chat</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Select Date</Text>
            <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

            <Text style={styles.sectionTitle}>Select Time</Text>
            <View style={styles.timeGrid}>
                {timeSlots.map(time => (
                    <TouchableOpacity key={time} style={[styles.timeChip, selectedTime === time && styles.timeChipSelected]} onPress={() => setSelectedTime(time)}>
                        <Text style={[styles.timeText, selectedTime === time && styles.timeTextSelected]}>{time}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
        <View style={styles.footer}>
            <Button title={isLoading ? "Booking..." : "Confirm Booking"} onPress={handleBooking} disabled={isLoading} />
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, padding: theme.spacing.lg, paddingBottom: theme.spacing.sm },
    sessionTypeContainer: { flexDirection: 'row', paddingHorizontal: theme.spacing.lg },
    sessionTypeChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.cardBackground, borderRadius: 12, padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, marginRight: theme.spacing.sm },
    sessionTypeSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
    sessionTypeText: { color: theme.colors.textDark, fontWeight: '600', marginLeft: 8 },
    sessionTypeTextSelected: { color: '#FFFFFF' },
    calendarContainer: { paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.lg },
    monthTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.md },
    daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    dayCell: { width: '14.28%', aspectRatio: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
    dayCellSelected: { backgroundColor: theme.colors.primary },
    dayText: { color: theme.colors.textDark, fontWeight: '500' },
    dayTextSelected: { color: '#FFFFFF' },
    timeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingHorizontal: theme.spacing.lg },
    timeChip: { backgroundColor: theme.colors.cardBackground, borderRadius: 12, paddingVertical: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, margin: theme.spacing.sm, width: '44%', alignItems: 'center' },
    timeChipSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
    timeText: { color: theme.colors.textDark, fontWeight: '600' },
    timeTextSelected: { color: '#FFFFFF' },
    footer: { padding: theme.spacing.lg, borderTopWidth: 1, borderTopColor: theme.colors.border }
});
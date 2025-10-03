import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Button from '../components/Button';
import theme from '../theme';

// Mock data for time slots
const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthName = "October 2025";
const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

export default function AvailabilityScreen({ navigation }) {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTimes, setSelectedTimes] = useState([]);

    const handleTimeSelect = (time) => {
        setSelectedTimes(prevTimes => 
            prevTimes.includes(time)
                ? prevTimes.filter(t => t !== time)
                : [...prevTimes, time]
        );
    };
    
    const handleSave = () => {
        // In a real app, you would send this data to the backend
        Alert.alert(
            "Availability Saved",
            `Date: ${selectedDate.toDateString()}\nTimes: ${selectedTimes.join(', ')}`,
            [{ text: "OK", onPress: () => navigation.goBack() }]
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.counsellor.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Set Availability</Text>
                <View style={{width: 30}} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.calendarContainer}>
                    <Text style={styles.monthTitle}>{monthName}</Text>
                    <View style={styles.daysHeader}>
                        {days.map(day => <Text key={day} style={styles.dayHeaderText}>{day}</Text>)}
                    </View>
                    <View style={styles.daysGrid}>
                        {calendarDays.map(day => (
                            <TouchableOpacity 
                                key={day} 
                                style={[styles.dayCell, selectedDate.getDate() === day && styles.dayCellSelected]}
                                onPress={() => setSelectedDate(new Date(selectedDate.setDate(day)))}
                            >
                                <Text style={[styles.dayText, selectedDate.getDate() === day && styles.dayTextSelected]}>{day}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Select Time Slots</Text>
                <View style={styles.timeGrid}>
                    {timeSlots.map(time => (
                        <TouchableOpacity 
                            key={time}
                            style={[styles.timeChip, selectedTimes.includes(time) && styles.timeChipSelected]}
                            onPress={() => handleTimeSelect(time)}
                        >
                            <Text style={[styles.timeText, selectedTimes.includes(time) && styles.timeTextSelected]}>{time}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

            </ScrollView>
             <View style={styles.footer}>
                <Button title="Save Availability" onPress={handleSave} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.counsellor.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark },
    scrollContent: { paddingBottom: 100 },
    calendarContainer: { paddingHorizontal: theme.spacing.lg, marginVertical: theme.spacing.md },
    monthTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.lg },
    daysHeader: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: theme.spacing.sm },
    dayHeaderText: { color: theme.colors.textMuted, fontWeight: 'bold' },
    daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    dayCell: { width: `${100/7}%`, aspectRatio: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 25 },
    dayCellSelected: { backgroundColor: theme.colors.counsellor.primary },
    dayText: { color: theme.colors.textDark, fontWeight: '500' },
    dayTextSelected: { color: '#FFFFFF' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, paddingHorizontal: theme.spacing.lg, marginTop: theme.spacing.lg, marginBottom: theme.spacing.sm },
    timeGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: theme.spacing.md },
    timeChip: { backgroundColor: theme.colors.counsellor.card, borderRadius: 12, padding: theme.spacing.md, borderWidth: 1.5, borderColor: theme.colors.border, margin: 8, alignItems: 'center', flexGrow: 1 },
    timeChipSelected: { backgroundColor: theme.colors.counsellor.primary, borderColor: theme.colors.counsellor.primary },
    timeText: { color: theme.colors.textDark, fontWeight: '600' },
    timeTextSelected: { color: '#FFFFFF' },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.counsellor.background
    }
});

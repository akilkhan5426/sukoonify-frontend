// sukoonify/screens/HomeDashboard.js
// FULLY UPDATED AND CORRECTED FILE

import React, { useEffect, useRef, useContext, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Animated, StatusBar, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import theme from "../theme";
import { homeModules } from "../content/modules";

const AnimatedView = ({ children, index, style }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, { toValue: 1, duration: 500, delay: index * 120, useNativeDriver: true }).start();
        Animated.timing(slideAnim, { toValue: 0, duration: 500, delay: index * 120, useNativeDriver: true }).start();
    }, [fadeAnim, slideAnim, index]);

    return (
        <Animated.View style={[style, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            {children}
        </Animated.View>
    );
};

const QuoteCard = ({ text }) => (
  <View style={styles.quoteCard}>
    <Text style={styles.quoteText}>{text}</Text>
    <Ionicons name="chatbubble-ellipses" size={24} color={theme.colors.textMuted} style={styles.quoteIcon} />
  </View>
);

export default function HomeDashboard({ navigation }) {
    const { user } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);
    const isFocused = useIsFocused();
    
    // --- THIS IS THE FIX ---
    // Safely access user.name with optional chaining (?.) to prevent crashes
    const userName = user?.name?.split(' ')[0] || 'User';
    const unreadCount = notifications.filter(n => !n.isRead).length;

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const { data } = await api.get('/notifications');
                setNotifications(data);
            } catch (error) {
                console.error("Failed to fetch notifications:", error);
                Alert.alert("Error", "Could not load notifications.");
            }
        };

        if (isFocused) {
            fetchNotifications();
        }
    }, [isFocused]);

    const getGreeting = () => {
        const currentHour = new Date().getHours();
        if (currentHour < 12) return `Good Morning, ${userName}!`;
        if (currentHour < 18) return `Good Afternoon, ${userName}!`;
        return `Good Evening, ${userName}!`;
    };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: theme.spacing.lg }}>
        
        <AnimatedView index={0} style={styles.header}>
          <TouchableOpacity style={styles.avatarButton} onPress={() => navigation.navigate('UserProfile')}>
             {/* --- THIS IS ALSO MADE SAFER --- */}
             {user?.profilePic ? (
                <Image source={{ uri: user.profilePic }} style={styles.avatarImage} />
             ) : (
                <View style={styles.avatarPlaceholder}><Ionicons name="person" size={24} color={theme.colors.primary} /></View>
             )}
          </TouchableOpacity>
          <View style={{ flex: 1 }} /> 
          <TouchableOpacity style={styles.notificationButton} onPress={() => navigation.navigate('Notifications')}>
            <Ionicons name="notifications-outline" size={28} color={theme.colors.textDark} />
            {unreadCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </AnimatedView>

        <AnimatedView index={1}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
        </AnimatedView>

        <AnimatedView index={2}>
            <Text style={styles.sectionTitle}>Explore</Text>
        </AnimatedView>
        
        <View style={styles.modulesGrid}>
          {homeModules.map((module, index) => (
            <AnimatedView key={module.id} index={2.5 + index * 0.5} style={styles.moduleButtonWrapper}>
              <TouchableOpacity style={styles.moduleButton} onPress={() => navigation.navigate(module.screen)}>
                <View style={[styles.moduleIconContainer, { backgroundColor: `${theme.colors.primary}20` }]}>
                  <Ionicons name={module.icon || 'apps-outline'} size={30} color={theme.colors.primary} />
                </View>
                <Text style={styles.moduleName}>{module.name === 'Booking Counsellor' ? 'Booking' : module.name}</Text>
              </TouchableOpacity>
            </AnimatedView>
          ))}
        </View>

        <AnimatedView index={4}>
            <TouchableOpacity style={styles.featuredCard} onPress={() => navigation.navigate('Booking')}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.featuredTitle}>1-on-1 Sessions</Text>
                    <Text style={styles.featuredSubtitle}>Let's open up to the things that matter the most.</Text>
                     <View style={styles.bookNowContainer}>
                        <Text style={styles.bookNowText}>Book Now</Text>
                        <Ionicons name="arrow-forward" size={14} color={theme.colors.primary} style={{marginLeft: 4}}/>
                    </View>
                </View>
                <Image source={require('../assets/Icons/meetup.png')} style={styles.featuredIcon}/>
            </TouchableOpacity>
        </AnimatedView>

        <AnimatedView index={5}>
            <Text style={styles.sectionTitle}>Daily Inspiration</Text>
            <QuoteCard text="It is better to conquer yourself than to win a thousand battles." />
        </AnimatedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm },
  avatarButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E1E9DA', justifyContent: 'center', alignItems: 'center' },
  avatarImage: { width: '100%', height: '100%', borderRadius: 22 },
  avatarPlaceholder: { width: '100%', height: '100%', borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.border },
  notificationButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  notificationBadge: { position: 'absolute', top: 5, right: 5, backgroundColor: theme.colors.error, borderRadius: 10, minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 },
  notificationText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  greeting: { fontSize: 28, fontWeight: 'bold', color: theme.colors.textDark, paddingHorizontal: theme.spacing.lg, marginTop: theme.spacing.sm, marginBottom: theme.spacing.sm },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: theme.colors.textDark, paddingHorizontal: theme.spacing.lg, marginTop: theme.spacing.md, marginBottom: theme.spacing.md },
  modulesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: theme.spacing.lg },
  moduleButtonWrapper: { width: '48%' },
  moduleButton: { alignItems: 'center', backgroundColor: theme.colors.cardBackground, padding: theme.spacing.md, borderRadius: 20, marginBottom: theme.spacing.md, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 4 },
  moduleIconContainer: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: theme.spacing.sm },
  moduleName: { color: theme.colors.textDark, fontWeight: '600', fontSize: 14, textAlign: 'center' },
  featuredCard: { backgroundColor: '#F5E6D8', borderRadius: 20, marginHorizontal: theme.spacing.lg, padding: theme.spacing.lg, flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.md, shadowColor: "#D1926B", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8, marginTop: theme.spacing.md },
  featuredTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark },
  featuredSubtitle: { fontSize: 14, color: theme.colors.textLight, marginVertical: theme.spacing.xs, flexShrink: 1 },
  bookNowContainer: { flexDirection: 'row', alignItems: 'center', marginTop: theme.spacing.sm },
  bookNowText: { color: theme.colors.primary, fontWeight: 'bold' },
  featuredIcon: { width: 60, height: 60, resizeMode: 'contain', marginLeft: theme.spacing.md },
  quoteCard: { backgroundColor: theme.colors.cardBackground, borderRadius: 20, marginHorizontal: theme.spacing.lg, padding: theme.spacing.lg, marginBottom: theme.spacing.md, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  quoteText: { flex: 1, fontSize: 15, color: theme.colors.textLight, fontStyle: 'italic', lineHeight: 22 },
  quoteIcon: { marginLeft: theme.spacing.md, alignSelf: 'flex-start', opacity: 0.5 },
});
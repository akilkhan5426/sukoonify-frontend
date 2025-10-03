// sukoonify/screens/CounsellorLoginScreen.js
// FULLY UPDATED FILE

import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Feather, Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext'; // <-- 1. Import context

export default function CounsellorLoginScreen({ navigation }) {
  const { login } = useContext(AuthContext); // <-- 2. Get login function
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleCounsellorLogin = async () => {
    setIsLoading(true);
    try {
      await login(email, password);
      // Navigation will be handled automatically by the AppNavigator
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" backgroundColor={theme.colors.counsellor.primary} />
        <ScrollView contentContainerStyle={{flexGrow: 1}} showsVerticalScrollIndicator={false}>
            <View style={styles.headerContainer}>
                <View style={styles.curve} />
                <MaterialCommunityIcons name="account-tie-voice" size={60} color="#FFFFFF" />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Sign In</Text>
                <Text style={styles.subtitle}>as Counsellor</Text>
                
                <Text style={styles.inputLabel}>Email Address</Text>
                <View style={styles.inputContainer}>
                    <Feather name="mail" size={20} color={theme.colors.textDark} style={styles.inputIcon} />
                    <TextInput style={styles.textInput} keyboardType="email-address" placeholder="counsellor@institution.edu" placeholderTextColor={theme.colors.textMuted} value={email} onChangeText={setEmail} />
                </View>

                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="lock-outline" size={20} color={theme.colors.textDark} style={styles.inputIcon} />
                    <TextInput style={styles.textInput} secureTextEntry={!isPasswordVisible} placeholder="Enter your password..." placeholderTextColor={theme.colors.textMuted} value={password} onChangeText={setPassword} />
                    <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                        <Feather name={isPasswordVisible ? 'eye' : 'eye-off'} size={20} color={theme.colors.textLight} />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.signInButton} onPress={handleCounsellorLogin} disabled={isLoading}>
                    <Text style={styles.signInButtonText}>{isLoading ? "Signing In..." : "Sign In"}</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
}

// Styles remain the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.counsellor.background },
  headerContainer: { height: 200, backgroundColor: theme.colors.counsellor.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 50, backgroundColor: theme.colors.counsellor.background, borderTopLeftRadius: 50, borderTopRightRadius: 50 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -20 },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.counsellor.secondary, textAlign: 'center' },
  subtitle: { fontSize: 20, color: theme.colors.counsellor.secondary, marginBottom: theme.spacing.lg, textAlign: 'center' },
  inputLabel: { fontSize: 16, color: theme.colors.textDark, alignSelf: 'flex-start', marginTop: 15, marginBottom: 5, fontWeight: '500' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 55, width: '100%', backgroundColor: theme.colors.counsellor.card, borderRadius: 30, paddingHorizontal: 15, borderWidth: 1.5, borderColor: '#F0F0F0' },
  inputIcon: { marginRight: 10, opacity: 0.7 },
  textInput: { flex: 1, fontSize: 16, color: theme.colors.textDark },
  signInButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, borderRadius: 30, width: '100%', marginTop: 25, backgroundColor: theme.colors.counsellor.primary },
  signInButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600', marginRight: 10 },
});
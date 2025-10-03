// sukoonify/screens/AdminSignUpScreen.js
// FULLY UPDATED AND CORRECTED FILE

import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';

export default function AdminSignUpScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    try {
      // The role 'admin' is passed here
      await signup(name, email, password, 'admin');
      // Navigation is now handled automatically by the AppNavigator
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" backgroundColor={theme.colors.admin.primary} />
        <ScrollView contentContainerStyle={{flexGrow: 1}}>
            <View style={styles.headerContainer}>
                <View style={styles.curve} />
                <MaterialCommunityIcons name="shield-account" size={60} color={theme.colors.admin.white} />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Admin Registration</Text>
                <Text style={styles.subtitle}>Create a New Administrator Account</Text>
                
                {/* --- THIS IS THE FIX --- */}
                {/* Ensure the correct onChangeText handler is on each input */}
                <TextInput 
                    placeholder="Full Name" 
                    style={styles.input} 
                    placeholderTextColor={theme.colors.textMuted} 
                    value={name} 
                    onChangeText={setName} // Correct: This updates the 'name' state
                />
                <TextInput 
                    placeholder="Admin Email" 
                    style={styles.input} 
                    placeholderTextColor={theme.colors.textMuted} 
                    value={email} 
                    onChangeText={setEmail} // Correct: This updates the 'email' state
                    keyboardType="email-address" 
                    autoCapitalize="none"
                />
                <TextInput 
                    placeholder="Password" 
                    style={styles.input} 
                    secureTextEntry 
                    placeholderTextColor={theme.colors.textMuted} 
                    value={password} 
                    onChangeText={setPassword} // Correct: This updates the 'password' state
                />
                
                <TouchableOpacity style={styles.signupButton} onPress={handleAdminSignUp} disabled={isLoading}>
                    <Text style={styles.signupButtonText}>{isLoading ? "Creating Account..." : "Sign Up"}</Text>
                    <Ionicons name="arrow-forward" size={20} color={theme.colors.admin.white} />
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('AdminLogin')}>
                        <Text style={styles.footerLink}>Sign In.</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.admin.background },
  headerContainer: { height: 220, backgroundColor: theme.colors.admin.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 60, backgroundColor: theme.colors.admin.background, borderTopLeftRadius: 60, borderTopRightRadius: 60 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -30 },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.admin.text, textAlign: 'center', marginBottom: theme.spacing.sm },
  subtitle: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginBottom: theme.spacing.xl },
  input: { backgroundColor: theme.colors.admin.white, borderRadius: 16, padding: 18, fontSize: 16, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  signupButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.admin.primary, paddingVertical: 18, borderRadius: 16, marginTop: theme.spacing.md },
  signupButtonText: { color: theme.colors.admin.white, fontSize: 16, fontWeight: 'bold', marginRight: 8 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.lg, },
  footerText: { color: theme.colors.textLight, fontSize: 14, },
  footerLink: { color: theme.colors.admin.primary, fontWeight: 'bold', fontSize: 14, },
});
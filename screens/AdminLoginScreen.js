// sukoonify/screens/AdminLoginScreen.js
// FULLY UPDATED FILE

import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext'; // <-- 1. Import context

export default function AdminLoginScreen({ navigation }) {
  const { login } = useContext(AuthContext); // <-- 2. Get login function
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = async () => {
    // NOTE: Using the general login for now. The backend will return an 'admin' role.
    setIsLoading(true);
    try {
      await login(email, password);
      // Navigation will be handled automatically by the AppNavigator now
    } catch (error) {
      Alert.alert("Login Failed", error.message);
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
                <MaterialCommunityIcons name="security" size={60} color={theme.colors.admin.white} />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Institution Login</Text>
                <Text style={styles.subtitle}>System Administrator Access</Text>
                <TextInput placeholder="Admin Email / ID" style={styles.input} placeholderTextColor={theme.colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" />
                <TextInput placeholder="Password" style={styles.input} secureTextEntry placeholderTextColor={theme.colors.textMuted} value={password} onChangeText={setPassword} />
                <TouchableOpacity style={styles.loginButton} onPress={handleAdminLogin} disabled={isLoading}>
                    <Text style={styles.loginButtonText}>{isLoading ? "Signing In..." : "Sign In"}</Text>
                    <Ionicons name="arrow-forward" size={20} color={theme.colors.admin.white} />
                </TouchableOpacity>
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('AdminSignUp')}>
                        <Text style={styles.footerLink}>Sign Up.</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
}

// Styles remain the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.admin.background },
  headerContainer: { height: 220, backgroundColor: theme.colors.admin.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 60, backgroundColor: theme.colors.admin.background, borderTopLeftRadius: 60, borderTopRightRadius: 60 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -30 },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.admin.text, textAlign: 'center', marginBottom: theme.spacing.sm },
  subtitle: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginBottom: theme.spacing.xl },
  input: { backgroundColor: theme.colors.admin.white, borderRadius: 16, padding: 18, fontSize: 16, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  loginButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.admin.primary, paddingVertical: 18, borderRadius: 16, marginTop: theme.spacing.md },
  loginButtonText: { color: theme.colors.admin.white, fontSize: 16, fontWeight: 'bold', marginRight: 8 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.lg, },
  footerText: { color: theme.colors.textLight, fontSize: 14, },
  footerLink: { color: theme.colors.admin.primary, fontWeight: 'bold', fontSize: 14, },
});
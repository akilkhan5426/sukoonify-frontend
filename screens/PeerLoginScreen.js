// sukoonify/screens/PeerLoginScreen.js
// FULLY UPDATED FILE

import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Feather, Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import Button from '../components/Button';
import { AuthContext } from '../context/AuthContext';

export default function PeerLoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
        Alert.alert("Error", "Please enter your email and password.");
        return;
    }
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" backgroundColor={theme.colors.peer.primary} />
        <ScrollView contentContainerStyle={{flexGrow: 1}} showsVerticalScrollIndicator={false}>
            <View style={styles.headerContainer}>
                <View style={styles.curve} />
                <MaterialCommunityIcons name="account-group" size={60} color="#FFFFFF" />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Sign In</Text>
                <Text style={styles.subtitle}>as Peer Supporter</Text>
                
                <Text style={styles.inputLabel}>Peer ID / Email</Text>
                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="account-outline" size={20} color={theme.colors.textDark} style={styles.inputIcon} />
                    <TextInput style={styles.textInput} placeholder="Enter your ID or Email" placeholderTextColor={theme.colors.textMuted} keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                </View>

                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputContainer}>
                    <Feather name="lock" size={20} color={theme.colors.textDark} style={styles.inputIcon} />
                    <TextInput style={styles.textInput} placeholder="Enter your password" placeholderTextColor={theme.colors.textMuted} secureTextEntry={!isPasswordVisible} value={password} onChangeText={setPassword} />
                    <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                        <Ionicons name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'} size={22} color={theme.colors.textMuted} />
                    </TouchableOpacity>
                </View>
                
                <Button title={isLoading ? "Signing In..." : "Sign In"} onPress={handleLogin} disabled={isLoading} style={styles.loginButton} textStyle={styles.loginButtonText} />

                {/* --- ADDED SIGN UP LINK --- */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('PeerSignUp')}>
                        <Text style={styles.footerLink}>Sign Up.</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.peer.background },
  headerContainer: { height: 200, backgroundColor: theme.colors.peer.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 50, backgroundColor: theme.colors.peer.background, borderTopLeftRadius: 50, borderTopRightRadius: 50 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -20 },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.peer.secondary, textAlign: 'center' },
  subtitle: { fontSize: 20, color: theme.colors.peer.secondary, marginBottom: theme.spacing.lg, textAlign: 'center' },
  inputLabel: { fontSize: 16, color: theme.colors.textDark, alignSelf: 'flex-start', marginTop: 15, marginBottom: 5, fontWeight: '500' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 55, width: '100%', backgroundColor: theme.colors.peer.card, borderRadius: 30, paddingHorizontal: 15, borderWidth: 1.5, borderColor: '#F0F0F0' },
  inputIcon: { marginRight: 10, opacity: 0.7 },
  textInput: { flex: 1, fontSize: 16, color: theme.colors.textDark },
  loginButton: { marginTop: theme.spacing.lg, backgroundColor: theme.colors.peer.primary, paddingVertical: 18, borderRadius: 16 },
  loginButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.lg, },
  footerText: { color: theme.colors.textLight, fontSize: 14, },
  footerLink: { color: theme.colors.peer.primary, fontWeight: 'bold', fontSize: 14, },
});
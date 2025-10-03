// sukoonify/screens/PeerSignUpScreen.js
// NEW FILE

import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';

export default function PeerSignUpScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePeerSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    try {
      // We pass 'peer-supporter' as the role
      await signup(name, email, password, 'peer-supporter');
      // Navigation will be handled automatically by the AppNavigator
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar barStyle="light-content" backgroundColor={theme.colors.peer.primary} />
        <ScrollView contentContainerStyle={{flexGrow: 1}}>
            <View style={styles.headerContainer}>
                <View style={styles.curve} />
                <MaterialCommunityIcons name="account-heart" size={60} color="#FFFFFF" />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Become a Peer</Text>
                <Text style={styles.subtitle}>Join the Support Community</Text>
                
                <TextInput placeholder="Full Name" style={styles.input} placeholderTextColor={theme.colors.textMuted} value={name} onChangeText={setName} />
                <TextInput placeholder="Email Address" style={styles.input} placeholderTextColor={theme.colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                <TextInput placeholder="Password" style={styles.input} secureTextEntry placeholderTextColor={theme.colors.textMuted} value={password} onChangeText={setPassword} />
                
                <Button
                    title={isLoading ? "Creating Account..." : "Sign Up"}
                    onPress={handlePeerSignUp}
                    disabled={isLoading}
                    style={styles.signupButton}
                    textStyle={styles.signupButtonText}
                />

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('PeerLogin')}>
                        <Text style={styles.footerLink}>Sign In.</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.peer.background },
  headerContainer: { height: 220, backgroundColor: theme.colors.peer.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 60, backgroundColor: theme.colors.peer.background, borderTopLeftRadius: 60, borderTopRightRadius: 60 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -30 },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.peer.secondary, textAlign: 'center', marginBottom: theme.spacing.sm },
  subtitle: { fontSize: 16, color: theme.colors.textLight, textAlign: 'center', marginBottom: theme.spacing.xl },
  input: { backgroundColor: theme.colors.peer.card, borderRadius: 16, padding: 18, fontSize: 16, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: '#eee' },
  signupButton: { marginTop: theme.spacing.md, backgroundColor: theme.colors.peer.primary, paddingVertical: 18, borderRadius: 16, },
  signupButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.lg, },
  footerText: { color: theme.colors.textLight, fontSize: 14, },
  footerLink: { color: theme.colors.peer.primary, fontWeight: 'bold', fontSize: 14, },
});
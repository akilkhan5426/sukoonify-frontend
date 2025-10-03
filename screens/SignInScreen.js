// sukoonify/screens/SignInScreen.js
// FULLY UPDATED FILE

import React, { useState, useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform, Dimensions, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import Input from "../components/Input";
import Button from "../components/Button";
import theme from "../theme";
import { AuthContext } from "../context/AuthContext"; // <-- 1. Import context

const { width } = Dimensions.get('window');

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const { login } = useContext(AuthContext); // <-- 2. Get login function
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }
    setIsLoading(true);
    try {
      await login(email, password);
      // Navigation will happen automatically from AppNavigator
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View style={styles.headerContainer}>
            <View style={styles.curve} />
            <Image source={require('../assets/Icons/logo_bird.png')} style={styles.birdLogo} />
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>Sign In Sukoonify</Text>
            <Input
              label="Email Address"
              iconName="mail-outline"
              placeholder="Enter your email..."
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <Input
              label="Password"
              iconName="lock-closed-outline"
              placeholder="Enter your password..."
              value={password}
              onChangeText={setPassword}
              isPassword
            />
            <Button
              title={isLoading ? "Signing In..." : "Sign In"}
              onPress={handleSignIn}
              icon="arrow-forward-outline"
              style={styles.mainButton}
              disabled={isLoading}
            />
            <View style={styles.socialLoginContainer}>
              <TouchableOpacity style={styles.socialButton}><Ionicons name="logo-facebook" size={24} color="#1877F2" /></TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}><Ionicons name="logo-google" size={24} color="#DB4437" /></TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}><Ionicons name="logo-instagram" size={24} color="#C13584" /></TouchableOpacity>
            </View>
            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                <Text style={styles.footerLink}>Sign Up.</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  headerContainer: { height: 200, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
  curve: { position: 'absolute', bottom: 0, width: width, height: 50, backgroundColor: theme.colors.background, borderTopLeftRadius: 50, borderTopRightRadius: 50 },
  birdLogo: { width: 60, height: 60, resizeMode: 'contain', tintColor: '#FFFFFF', marginBottom: 20 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -20 },
  title: { fontSize: 28, fontWeight: "bold", color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.lg },
  mainButton: { backgroundColor: theme.colors.primary, borderRadius: 16, marginVertical: 0, marginTop: theme.spacing.md },
  socialLoginContainer: { flexDirection: 'row', justifyContent: 'center', marginVertical: theme.spacing.lg },
  socialButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: theme.colors.cardBackground, justifyContent: 'center', alignItems: 'center', marginHorizontal: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.md },
  footerText: { color: theme.colors.textLight, fontSize: 14 },
  footerLink: { color: theme.colors.primary, fontWeight: 'bold', fontSize: 14 },
});
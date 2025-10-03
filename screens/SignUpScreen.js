// sukoonify/screens/SignUpScreen.js
// FULLY UPDATED FILE

import React, { useState, useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform, Dimensions, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Input from "../components/Input";
import Button from "../components/Button";
import theme from "../theme";
import { AuthContext } from "../context/AuthContext"; // <-- 1. Import context

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { signup } = useContext(AuthContext); // <-- 2. Get signup function
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    setIsLoading(true);
    try {
      await signup(name, email, password);
      // Navigation will happen automatically from AppNavigator
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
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
            <Text style={styles.title}>Sign Up For Free</Text>
            <Input
              label="Full Name"
              iconName="person-outline"
              placeholder="Enter your full name..."
              value={name}
              onChangeText={setName}
            />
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
            <Input
              label="Password Confirmation"
              iconName="lock-closed-outline"
              placeholder="Confirm your password..."
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              isPassword
            />
            <Button 
              title={isLoading ? "Creating Account..." : "Sign Up"}
              onPress={handleSignUp} 
              icon="arrow-forward-outline"
              style={styles.mainButton}
              disabled={isLoading}
            />
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
                <Text style={styles.footerLink}>Sign In.</Text>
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
  curve: { position: 'absolute', bottom: 0, width: Dimensions.get('window').width, height: 50, backgroundColor: theme.colors.background, borderTopLeftRadius: 50, borderTopRightRadius: 50 },
  birdLogo: { width: 60, height: 60, resizeMode: 'contain', tintColor: '#FFFFFF', marginBottom: 20 },
  content: { flex: 1, padding: theme.spacing.lg, marginTop: -20 },
  title: { fontSize: 28, fontWeight: "bold", color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.lg },
  mainButton: { backgroundColor: theme.colors.textDark, borderRadius: 16, marginVertical: 0, marginTop: theme.spacing.md },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: theme.spacing.xl },
  footerText: { color: theme.colors.textLight, fontSize: 14 },
  footerLink: { color: theme.colors.primary, fontWeight: 'bold', fontSize: 14 },
});
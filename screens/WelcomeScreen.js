import React from "react";
import { View, Text, StyleSheet, Image, SafeAreaView, Dimensions, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import Button from "../components/Button";
import theme from "../theme";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.topContent}>
        <Image
          source={require("../assets/Icons/logo_bird.png")}
          style={styles.birdLogo}
        />
        <Text style={styles.title}>Welcome to Sukoonify</Text>
        <Text style={styles.tagline}>For everyone, anywhere 🍃</Text>
      </View>

      <View style={styles.illustrationContainer}>
        <Image
          source={require("../assets/Icons/welcome_page.png")}
          style={styles.mainIllustration}
        />
      </View>

      <View style={styles.bottomContent}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate("Onboarding")}
          icon="arrow-forward-outline"
          style={styles.getStartedButton} // This button will now be GREEN
        />
        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
            <Text style={styles.signInLink}>Sign In.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: theme.spacing.lg,
  },
  topContent: {
    alignItems: 'center',
    marginTop: height * 0.05,
  },
  birdLogo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.textDark,
  },
  tagline: {
    fontSize: 16,
    color: theme.colors.textLight,
    marginTop: theme.spacing.xs,
  },
  illustrationContainer: {
    width: width,
    height: height * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainIllustration: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  bottomContent: {
    width: '100%',
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
  },
  getStartedButton: {
    width: '100%',
    borderRadius: 16,
    marginVertical: 0, // Reset margin
  },
  signInContainer: {
    flexDirection: 'row',
    marginTop: theme.spacing.md,
  },
  signInText: {
    color: theme.colors.textLight,
    fontSize: 14,
  },
  signInLink: {
    color: theme.colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
});
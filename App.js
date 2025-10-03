// sukoonify/App.js
// FULLY UPDATED FILE

import React from "react";
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from "./navigation/AppNavigator";
import { AuthProvider } from "./context/AuthContext"; // <-- 1. Import AuthProvider

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {/* 2. Wrap the Navigator with the Provider */}
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
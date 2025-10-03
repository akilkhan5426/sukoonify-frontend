// sukoonify/navigation/AppNavigator.js
// --- FINAL UPDATED FILE ---

import React, { useContext } from "react";
import { Platform, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import theme from "../theme";
import { AuthContext } from "../context/AuthContext";

// --- Screen Imports ---
import WelcomeScreen from "../screens/WelcomeScreen";
import OnboardingFlow from "../screens/OnboardingFlow";
import RoleSelectionScreen from "../screens/RoleSelectionScreen";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";
import AssessmentFlow from "../screens/AssessmentFlow";
import HomeDashboard from "../screens/HomeDashboard";
import PeerSupportScreen from "../screens/PeerSupportScreen";
import ChatbotScreen from "../screens/ChatbotScreen";
import ResourcesHubScreen from "../screens/ResourcesHubScreen";
import ResourceDetailScreen from "../screens/ResourceDetailScreen"; // <-- 1. IMPORTED NEW SCREEN
import BookingCounsellorScreen from "../screens/BookingCounsellorScreen";
import CounselorProfileScreen from "../screens/CounselorProfileScreen";
import BookingScreen from "../screens/BookingScreen";
import ChatScreen from "../screens/ChatScreen";
import UserProfileScreen from "../screens/UserProfileScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import RequestGroupScreen from '../screens/RequestGroupScreen';
import AdminLoginScreen from '../screens/AdminLoginScreen';
import AdminSignUpScreen from '../screens/AdminSignUpScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import AdminSendNotificationScreen from '../screens/AdminSendNotificationScreen';
import AdminAddCounsellorScreen from '../screens/AdminAddCounsellorScreen';
import AdminAddResourceScreen from '../screens/AdminAddResourceScreen';
import CounsellorLoginScreen from '../screens/CounsellorLoginScreen';
import CounsellorDashboardScreen from '../screens/CounsellorDashboardScreen';
import AvailabilityScreen from '../screens/AvailabilityScreen';
import CounsellorClientsScreen from '../screens/CounsellorClientsScreen';
// Peer supporter imports
import PeerLoginScreen from '../screens/PeerLoginScreen';
import PeerSignUpScreen from '../screens/PeerSignUpScreen';
import PeerDashboardScreen from '../screens/PeerDashboardScreen';
import CreateGroupScreen from '../screens/CreateGroupScreen';
import GroupRequestsScreen from '../screens/GroupRequestsScreen';
import GroupManagementScreen from '../screens/GroupManagementScreen';
import GroupChatScreen from '../screens/GroupChatScreen';

const AuthStack = createStackNavigator();
const AppStack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
    return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'ellipse-outline'; 
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Support') iconName = focused ? 'people' : 'people-outline';
          else if (route.name === 'Chatbot') iconName = focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline';
          else if (route.name === 'Resources') iconName = focused ? 'book' : 'book-outline';
          else if (route.name === 'Booking') iconName = focused ? 'calendar' : 'calendar-outline';
          return <Ionicons name={iconName} size={focused ? 26 : 24} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: { backgroundColor: theme.colors.tabBackground, borderTopWidth: 1, borderTopColor: theme.colors.border, height: Platform.OS === 'ios' ? 90 : 70, paddingTop: 10, paddingBottom: Platform.OS === 'ios' ? 30 : 10 },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      })}
    >
      <Tab.Screen name="Home" component={HomeDashboard} />
      <Tab.Screen name="Support" component={PeerSupportScreen} />
      <Tab.Screen name="Chatbot" component={ChatbotScreen} />
      <Tab.Screen name="Resources" component={ResourcesHubScreen} />
      <Tab.Screen name="Booking" component={BookingCounsellorScreen} />
    </Tab.Navigator>
  );
};

const AuthScreens = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
    <AuthStack.Screen name="Onboarding" component={OnboardingFlow} />
    <AuthStack.Screen name="RoleSelection" component={RoleSelectionScreen} />
    <AuthStack.Screen name="SignIn" component={SignInScreen} />
    <AuthStack.Screen name="SignUp" component={SignUpScreen} />
    <AuthStack.Screen name="AdminLogin" component={AdminLoginScreen} />
    <AuthStack.Screen name="AdminSignUp" component={AdminSignUpScreen} />
    <AuthStack.Screen name="CounsellorLogin" component={CounsellorLoginScreen} />
    <AuthStack.Screen name="PeerLogin" component={PeerLoginScreen} />
    <AuthStack.Screen name="PeerSignUp" component={PeerSignUpScreen} />
  </AuthStack.Navigator>
);

const AppScreens = () => {
  const { user } = useContext(AuthContext);

  let initialRouteName = "MainApp";
  if (user?.role === 'admin') initialRouteName = "AdminDashboard";
  else if (user?.role === 'counsellor') initialRouteName = "CounsellorDashboard";
  else if (user?.role === 'peer-supporter') initialRouteName = "PeerDashboard";

  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRouteName}>
      <AppStack.Screen name="MainApp" component={MainTabNavigator} />
      <AppStack.Screen name="Assessment" component={AssessmentFlow} />
      <AppStack.Screen name="CounselorProfile" component={CounselorProfileScreen} />
      <AppStack.Screen name="BookingFlow" component={BookingScreen} />
      <AppStack.Screen name="Chat" component={ChatScreen} />
      <AppStack.Screen name="UserProfile" component={UserProfileScreen} />
      <AppStack.Screen name="Notifications" component={NotificationsScreen} />
      <AppStack.Screen name="RequestGroup" component={RequestGroupScreen} />
      <AppStack.Screen name="ResourceDetail" component={ResourceDetailScreen} />
      <AppStack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      <AppStack.Screen name="AdminSendNotification" component={AdminSendNotificationScreen} />
      <AppStack.Screen name="AdminAddCounsellor" component={AdminAddCounsellorScreen} />
      <AppStack.Screen name="AdminAddResource" component={AdminAddResourceScreen} />
      <AppStack.Screen name="CounsellorDashboard" component={CounsellorDashboardScreen} />
      <AppStack.Screen name="Availability" component={AvailabilityScreen} />
      <AppStack.Screen name="CounsellorClients" component={CounsellorClientsScreen} />
      <AppStack.Screen name="PeerDashboard" component={PeerDashboardScreen} />
      <AppStack.Screen name="CreateGroup" component={CreateGroupScreen} />
      <AppStack.Screen name="GroupRequests" component={GroupRequestsScreen} />
      <AppStack.Screen name="GroupManagement" component={GroupManagementScreen} />
      <AppStack.Screen name="GroupChat" component={GroupChatScreen} />
    </AppStack.Navigator>
  );
};

export default function AppNavigator() {
  const { token, user, isLoading } = useContext(AuthContext);
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }
  return (
    <NavigationContainer>
      {token && user ? <AppScreens /> : <AuthScreens />}
    </NavigationContainer>
  );
}
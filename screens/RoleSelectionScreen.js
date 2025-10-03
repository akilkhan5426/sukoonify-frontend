import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { roles } from '../content/roles';
import theme from '../theme';

const RoleCard = ({ role, onPress }) => (
  <TouchableOpacity
    style={[styles.roleCard, { backgroundColor: role.bgColor }]}
    onPress={() => onPress(role.route, role.name)} 
  >
    <View style={styles.roleHeader}>
      <MaterialCommunityIcons name={role.icon} size={30} color={role.color} />
      <Text style={[styles.roleName, { color: role.color }]}>{role.name}</Text>
    </View>
    <Text style={styles.roleDescription}>{role.description}</Text>
  </TouchableOpacity>
);

export default function RoleSelectionScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const handleRoleSelect = (route, roleName) => { 
    navigation.navigate(route, { role: roleName }); 
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <ScrollView 
        style={styles.fullScreenContainer}
        contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }}
      >
        <View style={styles.headerContainer}>
          <Image 
            source={require('../assets/Icons/logo_bird.png')}
            style={styles.birdLogo} 
            resizeMode="contain"
          />
          <Text style={styles.mainTitle}>Welcome to Your Safe Space</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoSubtitle}>Your mental wellness journey starts here.</Text>
          <Text style={styles.infoText}>
            Choose your role to access personalized support and resources.
          </Text>
        </View>

        <Text style={styles.selectionTitle}>Select Your Role</Text>

        <View style={styles.rolesContainer}>
          {roles.map((role, index) => (
            <RoleCard key={index} role={role} onPress={handleRoleSelect} />
          ))}
        </View>

        {/* --- NEW: Admin Login Link --- */}
        <TouchableOpacity style={styles.adminLoginContainer} onPress={() => navigation.navigate('AdminLogin')}>
          <Text style={styles.adminLoginText}>
            Are you an administrator? <Text style={styles.adminLoginLink}>Login here.</Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 30,
  },
  birdLogo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.textDark,
    marginTop: 5,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 15,
    marginHorizontal: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  infoSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textDark,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  selectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: 20,
  },
  rolesContainer: {
    paddingHorizontal: 20,
  },
  roleCard: {
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    minHeight: 120,
    justifyContent: 'center',
    marginBottom: 15,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  roleName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  roleDescription: {
    fontSize: 14,
    color: theme.colors.textDark,
    marginTop: 5,
    lineHeight: 20,
  },
  adminLoginContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  adminLoginText: {
    color: theme.colors.textMuted,
    fontSize: 14,
  },
  adminLoginLink: {
    color: theme.colors.admin.primary,
    fontWeight: 'bold',
  }
});
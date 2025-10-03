import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';

export default function Button({ title, onPress, type = "primary", style, icon, disabled }) {
  const scaleValue = new Animated.Value(1);

  const handlePressIn = () => {
    Animated.spring(scaleValue, { toValue: 0.97, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();
  };

  const animatedStyle = { transform: [{ scale: scaleValue }] };

  // Determine styles based on type
  let buttonStyle = styles.buttonPrimary;
  let textStyle = styles.textPrimary;

  if (type === "outline") {
    buttonStyle = styles.buttonOutline;
    textStyle = styles.textOutline;
  }
  // --- THIS IS THE NEW STYLE ---
  if (type === "success") {
    buttonStyle = styles.buttonSuccess;
    textStyle = styles.textSuccess;
  }
  
  const disabledStyle = disabled ? styles.disabled : {};

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        style={[
          styles.buttonBase, 
          buttonStyle, 
          disabledStyle, 
          style
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        disabled={disabled}
      >
        <Text style={[styles.textBase, textStyle, { marginRight: icon ? 8 : 0 }]}>{title}</Text>
        {icon && <Ionicons name={icon} size={20} color={textStyle.color} />}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  buttonBase: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
    marginVertical: theme.spacing.sm,
  },
  textBase: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonPrimary: {
    backgroundColor: theme.colors.primary,
  },
  textPrimary: {
    color: '#FFFFFF',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },
  textOutline: {
    color: theme.colors.primary,
  },
  // --- NEW STYLES ADDED HERE ---
  buttonSuccess: {
    backgroundColor: '#E1E9DA', // Light green
    elevation: 0,
    shadowOpacity: 0,
  },
  textSuccess: {
    color: theme.colors.primary, // Dark green text
  },
  disabled: {
    backgroundColor: '#D7CCC8', // Muted background
    elevation: 0,
    shadowOpacity: 0,
  },
});
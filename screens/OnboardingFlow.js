import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { onboardingScreens } from '../content/onboarding';
import theme from '../theme';

const { width, height } = Dimensions.get('window');

export default function OnboardingFlow({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < onboardingScreens.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace('RoleSelection');
    }
  };
  
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  // This component renders each individual slide
  const renderSlide = ({ item }) => {
    return(
      <View style={[styles.slideContainer, { backgroundColor: item.backgroundColor }]}>
        {/* Background Illustration */}
        <Image source={item.image} style={styles.backgroundImage} />

        {/* Bottom Sheet Card */}
        <View style={styles.bottomSheet}>
          <View style={styles.progressContainer}>
            {onboardingScreens.map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.progressSegment, 
                  i === currentIndex ? styles.progressSegmentActive : {}
                ]} 
              />
            ))}
          </View>

          <Text style={styles.title}>
            {item.titlePart1}
            <Text style={{ color: item.highlightColor }}>{item.titleHighlight}</Text>
            {item.titlePart2}
          </Text>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Ionicons name="arrow-forward" size={32} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      {/* Skip Button - Added Back */}
      <TouchableOpacity 
        style={styles.skipButton} 
        onPress={() => navigation.replace('RoleSelection')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      
      <FlatList
        ref={flatListRef}
        data={onboardingScreens}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  skipButton: { // Style for the skip button
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10, // Make sure it's on top
    padding: 10,
  },
  skipText: {
    color: theme.colors.textDark,
    fontSize: 16,
    fontWeight: '600',
  },
  slideContainer: {
    width: width,
    height: height,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  // REMOVED: stepIndicator and stepText styles are no longer needed
  backgroundImage: {
    width: '100%',
    height: '70%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '40%',
    backgroundColor: theme.colors.cardBackground,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  progressContainer: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    marginHorizontal: 2,
  },
  progressSegmentActive: {
    backgroundColor: theme.colors.textDark,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: theme.colors.textDark,
    textAlign: 'center',
    lineHeight: 34,
  },
  nextButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: theme.colors.textDark,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8,
  },
});
import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Animated, Dimensions, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { assessmentQuestions } from "../content/assessment";
import Button from "../components/Button";
import theme from "../theme";

const { width } = Dimensions.get('window');
const AGES = Array.from({ length: 83 }, (_, i) => i + 18);
const AGE_ITEM_WIDTH = 60;

export default function AssessmentFlow({ navigation }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);

  const sliderPosition = useRef(new Animated.Value(0)).current;
  const [sliderLayout, setSliderLayout] = useState({ y: 0, height: 0 });

  const currentQuestion = assessmentQuestions[currentQuestionIndex];
  const totalQuestions = assessmentQuestions.length;

  useEffect(() => {
    if (currentQuestion.type === 'horizontal-scroller') {
      setSelectedOption(25);
    } else {
      setSelectedOption(null);
    }
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (currentQuestion.type === 'vertical-slider' && selectedOption && sliderLayout.height > 0) {
      const selectedIndex = currentQuestion.options.findIndex(opt => opt.id === selectedOption);
      if (selectedIndex !== -1) {
        const position = (sliderLayout.height / (currentQuestion.options.length - 1)) * selectedIndex;
        Animated.spring(sliderPosition, { toValue: position, useNativeDriver: false }).start();
      }
    }
  }, [selectedOption, sliderLayout, currentQuestion.type]);

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const newAnswers = { ...answers, [currentQuestion.id]: selectedOption };
    setAnswers(newAnswers);

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      navigation.replace("MainApp");
    }
  };

  const getItemLayout = (data, index) => ({
    length: AGE_ITEM_WIDTH,
    offset: AGE_ITEM_WIDTH * index,
    index,
  });

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case 'horizontal-scroller':
        return (
            <View style={styles.ageScrollerContainer}>
                <FlatList
                    data={AGES}
                    keyExtractor={(item) => item.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToAlignment="center"
                    snapToInterval={AGE_ITEM_WIDTH}
                    decelerationRate="fast"
                    contentContainerStyle={styles.ageScrollerContent}
                    onScroll={(e) => {
                        const index = Math.round(e.nativeEvent.contentOffset.x / AGE_ITEM_WIDTH);
                        const newAge = AGES[index];
                        if (newAge) { setSelectedOption(newAge); }
                    }}
                    initialScrollIndex={AGES.indexOf(25)}
                    getItemLayout={getItemLayout}
                    renderItem={({ item }) => (
                        <View style={styles.ageItemWrapper}>
                            <Text style={[styles.ageItem, selectedOption === item && styles.ageItemSelected]}>
                                {item}
                            </Text>
                        </View>
                    )}
                />
                <Text style={styles.ageLabel}>Years</Text>
            </View>
        );
      case 'single-choice-card':
      case 'single-choice-card-icon':
        return (
          <View>
            {currentQuestion.options.map((option) => (
              <TouchableOpacity key={option.id} style={[styles.choiceCard, selectedOption === option.id && styles.choiceCardSelected]} onPress={() => setSelectedOption(option.id)}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <Ionicons name={option.icon} size={24} color={selectedOption === option.id ? '#FFFFFF' : theme.colors.primary} />
                  <View style={{ marginLeft: theme.spacing.md, flex: 1 }}>
                    <Text style={[styles.choiceCardText, selectedOption === option.id && styles.choiceCardTextSelected]}>{option.text}</Text>
                    {option.subtext && <Text style={[styles.choiceCardSubtext, selectedOption === option.id && styles.choiceCardSubtextSelected]}>{option.subtext}</Text>}
                  </View>
                </View>
                <View style={[styles.radioCircle, selectedOption === option.id && styles.radioCircleSelected]}>
                  {selectedOption === option.id && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'single-choice-image':
         return (
            <View>
              <View style={styles.imageCardRow}>
                {currentQuestion.options.slice(0, 2).map((option) => (
                  <TouchableOpacity key={option.id} style={[styles.imageCard, selectedOption === option.id && styles.imageCardSelected]} onPress={() => setSelectedOption(option.id)}>
                    <Image source={option.image} style={styles.imageCardContent} />
                    <Text style={[styles.imageCardText, selectedOption === option.id && styles.imageCardTextSelected]}>{option.text}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {currentQuestion.options.slice(2).map((option) => (
                <TouchableOpacity key={option.id} style={[styles.choiceCard, {marginTop: theme.spacing.md}, selectedOption === option.id && styles.choiceCardSelected]} onPress={() => setSelectedOption(option.id)}>
                   <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <Ionicons name={option.icon} size={24} color={selectedOption === option.id ? '#FFFFFF' : theme.colors.primary} />
                    <Text style={[styles.choiceCardText, {marginLeft: theme.spacing.md}, selectedOption === option.id && styles.choiceCardTextSelected]}>{option.text}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
        );
      case 'vertical-slider':
        return (
          <View style={styles.sliderContainer}>
            <View style={styles.sliderTrackWrapper} onLayout={(event) => setSliderLayout(event.nativeEvent.layout)}>
              <View style={styles.sliderTrack} />
              <Animated.View style={[styles.sliderHandle, { top: sliderPosition }]} />
            </View>
            <View style={styles.sliderOptionsWrapper}>
              {currentQuestion.options.map((option) => (
                <TouchableOpacity key={option.id} style={styles.sliderOption} onPress={() => setSelectedOption(option.id)}>
                  <View>
                    <Text style={[styles.sliderText, selectedOption === option.id && styles.sliderTextSelected]}>{option.text}</Text>
                    <Text style={styles.sliderSubtext}>{option.subtext}</Text>
                  </View>
                  <Image source={option.icon} style={[styles.sliderIcon, selectedOption === option.id && styles.sliderIconSelected]}/>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Assessment</Text>
        <View style={styles.progressIndicator}>
          <Text style={styles.progressText}>{currentQuestionIndex + 1} of {totalQuestions}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.questionText}>{currentQuestion.questionText}</Text>
        {renderQuestion()}
      </View>
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleNext}
          icon="arrow-forward-outline"
          disabled={!selectedOption}
          style={styles.continueButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm },
  backButton: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.textDark },
  progressIndicator: { backgroundColor: '#F0EBE8', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12 },
  progressText: { color: theme.colors.textDark, fontWeight: '600' },
  content: { flex: 1, padding: theme.spacing.lg },
  questionText: { fontSize: 28, fontWeight: 'bold', color: theme.colors.textDark, textAlign: 'center', marginBottom: theme.spacing.xl },
  footer: { 
    paddingHorizontal: theme.spacing.lg, 
    paddingBottom: theme.spacing.sm,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  continueButton: {
    backgroundColor: theme.colors.textDark,
    borderRadius: 16,
    marginVertical: 0,
  },
  choiceCard: { backgroundColor: theme.colors.cardBackground, borderRadius: 16, borderWidth: 2, borderColor: theme.colors.border, padding: theme.spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.md },
  choiceCardSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  choiceCardText: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark },
  choiceCardTextSelected: { color: '#FFFFFF' },
  choiceCardSubtext: { fontSize: 14, color: theme.colors.textLight, marginTop: 4, flexShrink: 1 },
  choiceCardSubtextSelected: { color: '#FFFFFF', opacity: 0.9 },
  radioCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: theme.colors.border, justifyContent: 'center', alignItems: 'center' },
  radioCircleSelected: { borderColor: '#FFFFFF' },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#FFFFFF' },
  imageCardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  imageCard: { borderRadius: 20, borderWidth: 2, borderColor: theme.colors.border, padding: theme.spacing.sm, alignItems: 'center', width: '48%' },
  imageCardSelected: { borderColor: theme.colors.primary, backgroundColor: '#E1E9DA' },
  imageCardContent: { width: '100%', height: 100, resizeMode: 'contain' },
  imageCardText: { marginTop: theme.spacing.sm, fontWeight: '600', color: theme.colors.textLight },
  imageCardTextSelected: { color: theme.colors.primary },
  sliderContainer: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  sliderTrackWrapper: { width: 40, height: '100%', alignItems: 'center' },
  sliderTrack: { height: '100%', width: 2, backgroundColor: theme.colors.border },
  sliderHandle: { position: 'absolute', width: 24, height: 24, borderRadius: 12, borderWidth: 4, borderColor: theme.colors.accent, backgroundColor: '#FFFFFF', left: 8 },
  sliderOptionsWrapper: { flex: 1, justifyContent: 'space-between', height: '100%' },
  sliderOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: theme.spacing.sm },
  sliderText: { fontSize: 18, color: theme.colors.textMuted, fontWeight: '500' },
  sliderTextSelected: { color: theme.colors.accent, fontWeight: 'bold', fontSize: 20 },
  sliderSubtext: { fontSize: 12, color: theme.colors.textMuted },
  sliderIcon: { width: 40, height: 40, resizeMode: 'contain', opacity: 0.5 },
  sliderIconSelected: { transform: [{ scale: 1.3 }], opacity: 1 },
  ageScrollerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  ageScrollerContent: { paddingHorizontal: width / 2 - (AGE_ITEM_WIDTH / 2) },
  ageItemWrapper: { width: AGE_ITEM_WIDTH, alignItems: 'center', justifyContent: 'center' },
  ageItem: { fontSize: 48, fontWeight: '300', color: theme.colors.textMuted, opacity: 0.5 },
  ageItemSelected: { color: theme.colors.primary, fontWeight: '600', opacity: 1.0 },
  ageLabel: { fontSize: 16, color: theme.colors.textLight, marginTop: theme.spacing.sm },
});
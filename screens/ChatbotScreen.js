// sukoonify/screens/ChatbotScreen.js
// FULLY UPDATED FILE

import React, { useState, useRef, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Modal,
  ScrollView,
  Linking,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Markdown from 'react-native-markdown-display';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import axios from 'axios';
import theme from '../theme';
import Button from '../components/Button';
import { AuthContext } from '../context/AuthContext'; // <-- Import AuthContext

// Use the correct IP address for your backend server
const API_URL = "http://10.180.47.68:5000/api/chatbot"; 

const MENTAL_HEALTH_KEYWORDS = {
  urgent: [
    'suicide', 'kill myself', 'end my life', 'want to die', 'harm myself',
    'self harm', 'hurt myself', 'no reason to live', 'end it all'
  ],
  high: [
    'depressed', 'depression', 'severe anxiety', 'panic attack', 'hopeless', 'worthless',
    'overwhelmed', 'can\'t cope', 'in crisis', 'self-destructive'
  ],
};

const AIMessageBubble = ({ text }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <View style={[styles.messageBubble, styles.aiBubble]}>
        <Markdown style={{ body: { color: theme.colors.textDark, fontSize: 16 } }}>
          {text}
        </Markdown>
      </View>
    </Animated.View>
  );
};

export default function ChatbotScreen({ navigation }) {
  const { token } = useContext(AuthContext); // <-- Get the real token from context
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCrisisModalVisible, setIsCrisisModalVisible] = useState(false);
  const flatListRef = useRef(null);
  const tabBarHeight = useBottomTabBarHeight();

  useEffect(() => {
    setMessages([
      { id: '1', text: 'Hello! I\'m Sukoonify, your personal AI wellness assistant. How are you feeling today? 👋', sender: 'ai' }
    ]);
  }, []);

  const checkMentalHealthKeywords = (text) => {
    const lowerCaseText = text.toLowerCase();
    for (const word of MENTAL_HEALTH_KEYWORDS.urgent) {
      if (lowerCaseText.includes(word)) return 'urgent';
    }
    for (const word of MENTAL_HEALTH_KEYWORDS.high) {
      if (lowerCaseText.includes(word)) return 'high';
    }
    return 'low';
  };

  const triggerCrisisMode = () => setIsCrisisModalVisible(true);
  
  const handleSendMessage = async (messageText = inputMessage) => {
    const trimmedMessage = messageText.trim();
    if (trimmedMessage === '' || isLoading) return;

    const newUserMessage = { id: Date.now().toString(), text: trimmedMessage, sender: 'user' };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');

    const urgency = checkMentalHealthKeywords(trimmedMessage);
    if (urgency === 'urgent') {
      triggerCrisisMode();
      return; 
    }
    if (urgency === 'high') {
      const highConcernResponse = {
        id: Date.now().toString() + 'ai',
        sender: 'ai',
        text: "It sounds like you're dealing with a lot right now. For significant feelings like these, talking one-on-one with a professional can provide the best support. \n\nI strongly recommend **[booking a session with a counsellor](#booking)**. They are trained to help."
      };
      setMessages(prev => [...prev, highConcernResponse]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(
        API_URL,
        {
          messages: messages,
          currentMessage: trimmedMessage,
        },
        {
          headers: { 
            Authorization: `Bearer ${token}` // <-- Use the real token
          }
        }
      );
      
      const aiResponse = response.data.reply;
      const newAiMessage = { id: Date.now().toString() + 'ai', text: aiResponse, sender: 'ai' };
      setMessages(prev => [...prev, newAiMessage]);

    } catch (error) {
      console.error("Error fetching AI response:", error);
      const errorMsg = { id: Date.now().toString() + 'err', text: "I'm having a little trouble connecting right now. Please try again in a moment.", sender: 'ai' };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderMessage = ({ item }) => {
    if (item.sender === 'ai') {
      return <AIMessageBubble text={item.text} />;
    }
    return (
      <View style={[styles.messageBubble, styles.userBubble]}>
        <Text style={styles.userText}>{item.text}</Text>
      </View>
    );
  };
  
  const QuickActionButton = ({ text, icon, onPress }) => (
    <TouchableOpacity style={styles.quickActionChip} onPress={onPress}>
        <Ionicons name={icon} size={20} color={theme.colors.primary} style={{marginRight: 8}} />
        <Text style={styles.quickActionText}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Wellness Chat</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Booking')} style={styles.headerButton}>
            <Ionicons name="calendar-outline" size={24} color={theme.colors.textDark} />
        </TouchableOpacity>
      </View>
      
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActions}>
                <QuickActionButton text="Connect with Peers" icon="people-outline" onPress={() => navigation.navigate('Support')} />
                <QuickActionButton text="I'm feeling stressed" icon="cloudy-night-outline" onPress={() => handleSendMessage("I'm feeling a bit stressed")} />
                <QuickActionButton text="Give me a mindfulness tip" icon="leaf-outline" onPress={() => handleSendMessage("Give me a mindfulness tip")} />
            </ScrollView>
          }
        />

        <View style={[styles.inputContainer, { marginBottom: Platform.OS === 'ios' ? 0 : tabBarHeight / 3 }]}>
          <TextInput
            style={styles.textInput}
            value={inputMessage}
            onChangeText={setInputMessage}
            placeholder="Type your message..."
            placeholderTextColor={theme.colors.textMuted}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={() => handleSendMessage()} disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Ionicons name="arrow-up" size={24} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isCrisisModalVisible}
        onRequestClose={() => setIsCrisisModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                    <Ionicons name="warning" size={24} color="#FF3B30" />
                    <Text style={styles.modalTitle}>Immediate Support Needed</Text>
                </View>
                <Text style={styles.modalMessage}>
                    It sounds like you are in significant distress. Please reach out for immediate help. Your safety is the top priority.
                </Text>

                <TouchableOpacity style={styles.emergencyButton} onPress={() => Linking.openURL('tel:14416')}>
                    <Ionicons name="call" size={20} color="white" />
                    <Text style={styles.emergencyButtonText}>Call Tele MANAS Helpline (14416)</Text>
                </TouchableOpacity>

                <Button
                    title="Book a Counsellor Now"
                    onPress={() => {
                        setIsCrisisModalVisible(false);
                        navigation.navigate('Booking');
                    }}
                    icon="calendar"
                    type="primary"
                />

                <TouchableOpacity onPress={() => setIsCrisisModalVisible(false)} style={{marginTop: theme.spacing.md}}>
                    <Text style={{color: theme.colors.textMuted, textAlign: 'center'}}>Dismiss</Text>
                </TouchableOpacity>
            </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textDark,
  },
  headerButton: {
    padding: 8,
  },
  messageList: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  messageBubble: {
    padding: theme.spacing.md,
    borderRadius: 20,
    marginBottom: theme.spacing.sm,
    maxWidth: '85%',
  },
  userBubble: {
    backgroundColor: theme.colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  userText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  aiBubble: {
    backgroundColor: theme.colors.cardBackground,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.background,
  },
  textInput: {
    flex: 1,
    minHeight: 45,
    maxHeight: 120,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 25,
    paddingHorizontal: theme.spacing.md,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    fontSize: 16,
    paddingTop: Platform.OS === 'ios' ? 12 : 0,
  },
  sendButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActions: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
  },
  quickActionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quickActionText: {
    color: theme.colors.primary,
    fontWeight: '600'
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 20,
    padding: theme.spacing.lg,
    alignItems: 'stretch',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textDark,
    textAlign: 'center',
    marginLeft: 8
  },
  modalMessage: {
    fontSize: 16,
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    lineHeight: 22
  },
  emergencyButton: {
    backgroundColor: '#FF3B30',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: 12,
    marginBottom: theme.spacing.sm
  },
  emergencyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16
  },
});
import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';

const mockMessages = [
    { id: '1', text: 'Hello! How can I help you today?', sender: 'counselor' },
    { id: '2', text: 'Hi, I\'ve been feeling a bit stressed lately.', sender: 'user' },
    { id: '3', text: 'I understand. Can you tell me more about what\'s been on your mind?', sender: 'counselor' },
];

export default function ChatScreen({ route, navigation }) {
    const { counselorName } = route.params;

    const renderMessage = ({ item }) => (
        <View style={[
            styles.messageBubble, 
            item.sender === 'user' ? styles.userBubble : styles.counselorBubble
        ]}>
            <Text style={item.sender === 'user' ? styles.userText : styles.counselorText}>{item.text}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <View style={styles.avatarPlaceholder} />
                    <Text style={styles.headerTitle}>{counselorName}</Text>
                </View>
                <View style={{width: 28}} />
            </View>

            <FlatList
                data={mockMessages}
                renderItem={renderMessage}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.messageList}
            />

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.textInput}
                    placeholder="Type your message..."
                    placeholderTextColor={theme.colors.textMuted}
                />
                <TouchableOpacity style={styles.sendButton}>
                    <Ionicons name="send" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border, justifyContent: 'space-between' },
    headerTitleContainer: { flexDirection: 'row', alignItems: 'center' },
    avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.border, marginRight: theme.spacing.sm },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark },
    messageList: { padding: theme.spacing.md },
    messageBubble: { padding: theme.spacing.md, borderRadius: 20, marginBottom: theme.spacing.sm, maxWidth: '80%' },
    userBubble: { backgroundColor: theme.colors.primary, alignSelf: 'flex-end', borderBottomRightRadius: 5 },
    userText: { color: '#FFFFFF' },
    counselorBubble: { backgroundColor: theme.colors.cardBackground, alignSelf: 'flex-start', borderBottomLeftRadius: 5 },
    counselorText: { color: theme.colors.textDark },
    inputContainer: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.border },
    textInput: { flex: 1, height: 50, backgroundColor: theme.colors.cardBackground, borderRadius: 25, paddingHorizontal: theme.spacing.md, marginRight: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.border },
    sendButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
});
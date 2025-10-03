import React, { useState, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { groupMessages } from '../content/chatMessages';
import theme from '../theme';

// A list of friendly, anonymous nicknames for Peer Supporters
const anonymousNicknames = [
    'MindfulExplorer', 'ZenithSeeker', 'KindredSpirit', 'HopeWeaver', 'CalmCaptain',
    'SereneSoul', 'InsightfulFriend', 'HarmonyHelper', 'GrowthGuide', 'PositivityPal'
];

// This function picks a random nickname from the list
const getRandomNickname = () => anonymousNicknames[Math.floor(Math.random() * anonymousNicknames.length)];

export default function GroupChatScreen({ route, navigation }) {
    const { group, userRole } = route.params; 

    const initialMessages = groupMessages[group.id] || groupMessages.default;
    const [messages, setMessages] = useState(initialMessages);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef();

    // --- NEW NICKNAME LOGIC ---
    // useMemo ensures the peer gets ONE random nickname and keeps it for the entire chat session.
    const peerNickname = useMemo(() => getRandomNickname(), []);
    
    const currentUser = {
        id: userRole === 'Peer' ? 'peer_user' : 'student_user',
        name: userRole === 'Peer' ? peerNickname : 'You',
    };

    const handleSend = () => {
        if (inputText.trim().length === 0) return;

        const newMessage = {
            id: Date.now().toString(),
            text: inputText,
            user: currentUser,
        };

        setMessages(prevMessages => [newMessage, ...prevMessages]);
        setInputText('');
    };

    const renderMessage = ({ item }) => {
        const isMyMessage = item.user.id === currentUser.id;
        
        // --- UPDATED ANONYMIZATION LOGIC ---
        let displayName = item.user.name;
        // If the message is from a "Peer Supporter" in the mock data, and it's not our message,
        // display it with a random nickname to simulate other peers.
        if (item.user.name === 'Peer Supporter' && !isMyMessage) {
            displayName = getRandomNickname();
        }

        return (
            <View style={[styles.messageBubble, isMyMessage ? styles.myMessage : styles.otherMessage]}>
                {!isMyMessage && <Text style={styles.senderName}>{displayName}</Text>}
                <Text style={[styles.messageText, isMyMessage ? styles.myMessageText : styles.otherMessageText]}>{item.text}</Text>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <MaterialCommunityIcons name={group.icon} size={22} color={group.color} />
                    <Text style={styles.headerTitle}>{group.name}</Text>
                </View>
                <View style={{ width: 28 }} />
            </View>

            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.messageList}
                inverted 
            />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type your message..."
                        placeholderTextColor={theme.colors.textMuted}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                        <Ionicons name="arrow-up-circle" size={36} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    headerTitleContainer: { flexDirection: 'row', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.textDark, marginLeft: 8 },
    messageList: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm },
    messageBubble: { borderRadius: 20, padding: 12, marginBottom: 10, maxWidth: '80%' },
    myMessage: { alignSelf: 'flex-end', backgroundColor: theme.colors.primary, borderBottomRightRadius: 5 },
    otherMessage: { alignSelf: 'flex-start', backgroundColor: theme.colors.cardBackground, borderBottomLeftRadius: 5, borderWidth: 1, borderColor: theme.colors.border },
    senderName: { color: theme.colors.primary, fontWeight: 'bold', marginBottom: 4 },
    messageText: { fontSize: 16 },
    myMessageText: { color: '#FFFFFF' },
    otherMessageText: { color: theme.colors.textDark },
    inputContainer: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.border },
    textInput: { flex: 1, backgroundColor: theme.colors.cardBackground, borderRadius: 25, paddingHorizontal: 16, paddingVertical: 10, marginRight: 10, borderWidth: 1, borderColor: theme.colors.border, fontSize: 16 },
    sendButton: { justifyContent: 'center', alignItems: 'center' },
});
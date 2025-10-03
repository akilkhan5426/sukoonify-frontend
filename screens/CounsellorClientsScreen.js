import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { counsellorData } from '../content/counsellorData';
import theme from '../theme';

const ClientCard = ({ item, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
        <Image source={{ uri: item.profilePic }} style={styles.avatar} />
        <View style={styles.textContainer}>
            <Text style={styles.clientName}>{item.name}</Text>
            <Text style={styles.lastMessage} numberOfLines={1}>"{item.lastMessage}"</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.textMuted} />
    </TouchableOpacity>
);

export default function CounsellorClientsScreen({ navigation }) {
    const handleClientPress = (client) => {
        // Navigate to the existing chat screen, passing the student's name
        navigation.navigate('Chat', { counselorName: client.name });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.counsellor.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Clients</Text>
                <View style={{width: 30}} />
            </View>
            <FlatList
                data={counsellorData.clients}
                renderItem={({ item }) => <ClientCard item={item} onPress={() => handleClientPress(item)} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContainer}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: theme.colors.counsellor.background 
    },
    header: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: theme.spacing.md 
    },
    headerTitle: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: theme.colors.textDark 
    },
    listContainer: {
        padding: theme.spacing.md,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.counsellor.card,
        padding: theme.spacing.md,
        borderRadius: 15,
        marginBottom: theme.spacing.md,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: theme.spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    clientName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.textDark,
    },
    lastMessage: {
        fontSize: 14,
        color: theme.colors.textLight,
        fontStyle: 'italic',
        marginTop: 4,
    },
});

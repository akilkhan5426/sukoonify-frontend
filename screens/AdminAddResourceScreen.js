// sukoonify/screens/AdminAddResourceScreen.js
// --- FULLY UPDATED AND CORRECTED ---

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import api from '../services/api';
import Button from '../components/Button';
import theme from '../theme';

// --- IMPORTANT: REPLACE WITH YOUR CLOUDINARY DETAILS ---
const CLOUDINARY_CLOUD_NAME = 'dcey6ejb7'; // <-- Put your Cloudinary cloud name here
const CLOUDINARY_UPLOAD_PRESET = 'sukoonify_unsigned'; // <-- Put your unsigned upload preset name here

export default function AdminAddResourceScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Guided Meditations');
    const [type, setType] = useState('audio'); // Default to a valid, lowercase option
    const validTypes = ["audio", "video", "article", "pdf", "other"];
    
    // State for file upload
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleFilePick = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to make this work!');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All, // <-- DEPRECATION FIX
            allowsEditing: false,
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedFile(result.assets[0]);
        }
    };

    const handleSave = async () => {
        if (!title || !category || !type) {
            Alert.alert("Error", "Please fill in title, category, and type.");
            return;
        }
        if (!selectedFile) {
            Alert.alert("Error", "Please select a media file to upload.");
            return;
        }

        setIsUploading(true);
        setIsSaving(true);

        const formData = new FormData();
        formData.append('file', {
            uri: selectedFile.uri,
            type: selectedFile.type === 'video' ? 'video/mp4' : 'image/jpeg',
            name: selectedFile.fileName || selectedFile.uri.split('/').pop(),
        });
        formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

        try {
            const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`;
            const cloudinaryResponse = await axios.post(cloudinaryUrl, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadProgress(progress);
                },
            });

            const uploadedUrl = cloudinaryResponse.data.secure_url;
            setIsUploading(false);

            await api.post('/resources', { title, category, type, url: uploadedUrl });
            
            Alert.alert("Success", "Resource has been added.");
            navigation.goBack();

        } catch (error) {
            console.error("Upload or save failed:", error.response?.data || error);
            Alert.alert("Error", "An error occurred during upload or save.");
        } finally {
            setIsUploading(false);
            setIsSaving(false);
            setUploadProgress(0);
        }
    };

    const isLoading = isUploading || isSaving;

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="chevron-left" size={30} color={theme.colors.admin.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add New Resource</Text>
                <View style={{width: 30}} />
            </View>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Resource Title</Text>
                <TextInput style={styles.input} placeholder="e.g., 10-Minute Mindful Breathing" value={title} onChangeText={setTitle} />

                <Text style={styles.label}>Category</Text>
                <TextInput style={styles.input} placeholder="e.g., Guided Meditations" value={category} onChangeText={setCategory} />

                {/* --- TYPE SELECTOR UI (REPLACES TEXTINPUT) --- */}
                <Text style={styles.label}>Type</Text>
                <View style={styles.typeSelectorContainer}>
                    {validTypes.map((validType) => (
                        <TouchableOpacity
                            key={validType}
                            style={[
                                styles.typeButton,
                                type === validType && styles.typeButtonSelected
                            ]}
                            onPress={() => setType(validType)}
                        >
                            <Text style={[
                                styles.typeButtonText,
                                type === validType && styles.typeButtonTextSelected
                            ]}>
                                {validType.charAt(0).toUpperCase() + validType.slice(1)} 
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                
                <Text style={styles.label}>Media File</Text>
                <TouchableOpacity style={styles.filePicker} onPress={handleFilePick}>
                    <MaterialCommunityIcons name="upload" size={24} color={theme.colors.primary} />
                    <Text style={styles.filePickerText}>{selectedFile ? 'Change File' : 'Select File'}</Text>
                </TouchableOpacity>
                
                {selectedFile && <Text style={styles.fileName}>{selectedFile.fileName || selectedFile.uri.split('/').pop()}</Text>}

                {isUploading && (
                    <View style={styles.progressContainer}>
                        <Text>Uploading: {uploadProgress}%</Text>
                        <ActivityIndicator style={{marginLeft: 10}} color={theme.colors.primary}/>
                    </View>
                )}

                <Button title={isLoading ? (isUploading ? `Uploading... ${uploadProgress}%` : "Saving...") : "Save Resource"} onPress={handleSave} disabled={isLoading} style={{marginTop: 30}} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.admin.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.admin.text },
    content: { padding: theme.spacing.lg },
    label: { fontSize: 16, fontWeight: '600', color: theme.colors.textDark, marginBottom: theme.spacing.sm, marginTop: theme.spacing.md },
    input: { backgroundColor: theme.colors.admin.white, padding: theme.spacing.md, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: theme.colors.border },
    filePicker: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.admin.white, padding: theme.spacing.md, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, justifyContent: 'center' },
    filePickerText: { marginLeft: 10, fontSize: 16, color: theme.colors.primary, fontWeight: '600' },
    fileName: { marginTop: 10, color: theme.colors.textLight, fontStyle: 'italic' },
    progressContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
    typeSelectorContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: theme.spacing.md,
    },
    typeButton: {
        backgroundColor: theme.colors.admin.white,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginRight: 10,
        marginBottom: 10,
    },
    typeButtonSelected: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    typeButtonText: {
        color: theme.colors.textDark,
        fontWeight: '600',
    },
    typeButtonTextSelected: {
        color: theme.colors.white,
    },
});
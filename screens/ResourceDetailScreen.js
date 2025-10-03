// sukoonify/screens/ResourceDetailScreen.js
// --- COMPLETE UX OVERHAUL ---

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';
import Slider from '@react-native-community/slider';
import theme from '../theme';

// Helper function to format time from milliseconds to MM:SS
const formatTime = (millis) => {
    if (!millis) return '00:00';
    const totalSeconds = Math.floor(millis / 1000);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export default function ResourceDetailScreen({ route, navigation }) {
    const { resource } = route.params;
    const videoRef = useRef(null);
    const controlsTimeout = useRef(null);

    const [status, setStatus] = useState({});
    const [isBuffering, setIsBuffering] = useState(true);
    const [controlsVisible, setControlsVisible] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const controlsOpacity = useRef(new Animated.Value(1)).current;

    // This function is the "heartbeat" of our player, getting constant updates from the video.
    const onPlaybackStatusUpdate = (newStatus) => {
        if (newStatus.isLoaded) {
            setStatus(newStatus);
            // If the video starts playing, we know it's no longer buffering.
            if (newStatus.isPlaying && isBuffering) {
                setIsBuffering(false);
            }
            // Reset buffer state if video is paused and at the beginning
            if (!newStatus.isPlaying && newStatus.positionMillis === 0) {
                setIsBuffering(true);
            }
        }
    };

    // --- Control Functions ---
    const handlePlayPause = () => {
        status.isPlaying ? videoRef.current.pauseAsync() : videoRef.current.playAsync();
        resetControlsTimeout();
    };

    const handleSeek = (value) => {
        videoRef.current.setPositionAsync(value);
        resetControlsTimeout();
    };

    const toggleFullscreen = async () => {
        if (!isFullscreen) {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
        } else {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        }
        setIsFullscreen(!isFullscreen);
        resetControlsTimeout();
    };

    // --- UI Visibility Functions ---
    const hideControls = () => {
        Animated.timing(controlsOpacity, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
            setControlsVisible(false);
        });
    };

    const showControls = () => {
        setControlsVisible(true);
        Animated.timing(controlsOpacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
        resetControlsTimeout();
    };

    const resetControlsTimeout = () => {
        if (controlsTimeout.current) {
            clearTimeout(controlsTimeout.current);
        }
        controlsTimeout.current = setTimeout(hideControls, 4000); // Hide after 4 seconds
    };

    const onContainerPress = () => {
        if (controlsVisible) {
            hideControls();
            if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
        } else {
            showControls();
        }
    };

    // --- Header ---
    const Header = () => (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.headerTitle} numberOfLines={1}>{resource.title}</Text>
            <View style={{ width: 28 }} />
        </View>
    );
    
    // --- The Main Render ---
    if (resource.type !== 'video') {
         // Fallback for non-video content
        return (
             <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                 <Header/>
                 <View style={styles.placeholderContainer}>
                    <Text style={styles.placeholderText}>This content type is not a video.</Text>
                 </View>
             </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={isFullscreen ? [] : ['top', 'bottom']}>
            {!isFullscreen && <Header />}
            <TouchableOpacity activeOpacity={1} style={styles.videoWrapper} onPress={onContainerPress}>
                <Video
                    ref={videoRef}
                    style={styles.videoPlayer}
                    source={{ uri: resource.url }}
                    resizeMode={Video.RESIZE_MODE_CONTAIN}
                    onPlaybackStatusUpdate={onPlaybackStatusUpdate}
                    onError={(error) => console.error("Video Error:", error)}
                />

                {isBuffering && (
                    <View style={styles.overlay}>
                        <ActivityIndicator size="large" color="#FFF" />
                    </View>
                )}

                {controlsVisible && (
                    <Animated.View style={[styles.overlay, { opacity: controlsOpacity }]}>
                        {/* Center Play/Pause Button */}
                        <TouchableOpacity style={styles.playPauseButton} onPress={handlePlayPause}>
                            <Ionicons name={status.isPlaying ? 'pause' : 'play'} size={60} color="#FFF" />
                        </TouchableOpacity>

                        {/* Bottom Control Bar */}
                        <View style={styles.controlsContainer}>
                            <Text style={styles.timeText}>{formatTime(status.positionMillis)}</Text>
                            <Slider
                                style={styles.slider}
                                minimumValue={0}
                                maximumValue={status.durationMillis || 1}
                                value={status.positionMillis || 0}
                                onSlidingComplete={handleSeek}
                                onValueChange={resetControlsTimeout}
                                minimumTrackTintColor={theme.colors.primary}
                                maximumTrackTintColor="rgba(255, 255, 255, 0.5)"
                                thumbTintColor={theme.colors.primary}
                            />
                            <Text style={styles.timeText}>{formatTime(status.durationMillis)}</Text>
                            <TouchableOpacity onPress={toggleFullscreen} style={styles.fullscreenButton}>
                                <Ionicons name={isFullscreen ? 'contract' : 'expand'} size={24} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                )}
            </TouchableOpacity>
        </SafeAreaView>
    );
}


// --- All the new styles for our custom player ---
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.md, backgroundColor: theme.colors.background },
    headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: theme.colors.textDark, marginHorizontal: 10 },
    videoWrapper: { flex: 1, justifyContent: 'center' },
    videoPlayer: { width: '100%', height: '100%' },
    overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)' },
    playPauseButton: {},
    controlsContainer: {
        position: 'absolute',
        bottom: 20,
        left: 10,
        right: 10,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    timeText: { color: '#FFF', fontWeight: '600' },
    slider: { flex: 1, marginHorizontal: 10 },
    fullscreenButton: { paddingLeft: 10 },
    placeholderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    placeholderText: { textAlign: 'center', fontSize: 16, color: theme.colors.textLight, padding: theme.spacing.lg },
});
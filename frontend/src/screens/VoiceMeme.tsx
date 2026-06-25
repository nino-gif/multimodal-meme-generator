import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ActivityIndicator, PermissionsAndroid, Platform } from 'react-native';
import AudioRecord from 'react-native-audio-record';
import axios from 'axios';
import Share from 'react-native-share'; 

const VoiceMeme = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [memeResult, setMemeResult] = useState<string | null>(null);
  const shareVoiceMeme = async () => {
  if (!memeResult) return;

  const shareOptions = {
    title: 'Mon Meme Vocal',
    message: `L'IA a transformé ma voix en meme :\n\n"${memeResult}"`,
  };

  try {
    await Share.open(shareOptions);
  } catch (error) {
    console.log('Erreur partage:', error);
  }
};

  useEffect(() => {
    // Configuration de l'enregistreur
    requestPermission();

    const options = {
      sampleRate: 16000,  // Qualité optimale pour l'IA Whisper
      channels: 1,        // Mono
      bitsPerSample: 16,
      audioSource: 6,     // Micro
      wavFile: 'voice_meme.wav' // Format WAV (très bien supporté par les IA)
    };

    AudioRecord.init(options);
  }, []);

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const onStartRecord = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert("Erreur", "Permission micro refusée");
      return;
    }
    setMemeResult(null);
    setIsRecording(true);
    AudioRecord.start();
  };

  const onStopRecord = async () => {
    setIsRecording(false);
    const audioFile = await AudioRecord.stop();
    console.log('Fichier audio enregistré à :', audioFile);
    uploadAudio(audioFile);
  };

  const uploadAudio = async (uri: string) => {
    setLoading(true);
    const SERVER_IP = "192.168.23.68"; // TON IP
    
    const formData = new FormData();
    formData.append('meme_audio', {
      uri: Platform.OS === 'android' ? `file://${uri}` : uri,
      type: 'audio/wav',
      name: 'voice_meme.wav',
    } as any);

    try {
      const response = await axios.post(`http://${SERVER_IP}:5000/voice-to-meme`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMemeResult(response.data.ai_suggestion);
    } catch (error) {
      console.error(error);
      Alert.alert("Erreur", "Le serveur n'a pas pu traiter l'audio.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice-to-Meme 🎤</Text>
      <Text style={styles.subtitle}>Maintenez le micro pour parler</Text>

      <TouchableOpacity
        style={[styles.micButton, isRecording && styles.micActive]}
        onPressIn={onStartRecord}
        onPressOut={onStopRecord}
      >
        <Text style={styles.micEmoji}>{isRecording ? '⏹️' : '🎤'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#6200ee" style={{marginTop: 20}} />}

      {memeResult && (
        <View style={styles.resultCard}>
          <Text style={styles.resultText}>{memeResult}</Text>
        </View>
      )}

      {memeResult && (
  <View style={styles.resultCard}>
    <Text style={styles.resultText}>{memeResult}</Text>
    
    <TouchableOpacity 
      style={styles.shareButton} 
      onPress={shareVoiceMeme}
    >
      <Text style={styles.shareButtonText}>PARTAGER LA BLAGUE 📱</Text>
    </TouchableOpacity>
  </View>
)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#6200ee', marginTop: 40 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 50 },
  micButton: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#6200ee',
    justifyContent: 'center', alignItems: 'center', elevation: 10
  },
  micActive: { backgroundColor: '#ff4757', transform: [{ scale: 1.1 }] },
  micEmoji: { fontSize: 40 },
  resultCard: { marginTop: 40, padding: 20, backgroundColor: '#f1f2f6', borderRadius: 15, width: '100%' },
  resultText: { fontSize: 18, fontWeight: 'bold', color: '#2f3542', textAlign: 'center' },

  shareButton: {
  backgroundColor: '#25D366',
  padding: 15,
  borderRadius: 10,
  marginTop: 20,
  alignItems: 'center'
},
shareButtonText: { color: '#fff', fontWeight: 'bold' }
});

export default VoiceMeme;
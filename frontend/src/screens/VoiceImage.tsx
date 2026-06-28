import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, ActivityIndicator, Alert, Platform, PermissionsAndroid } from 'react-native';
import AudioRecord from 'react-native-audio-record';
import axios from 'axios';

const VoiceImage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [transcription, setTranscription] = useState('');

  useEffect(() => {
    const options = { sampleRate: 16000, channels: 1, bitsPerSample: 16, wavFile: 'voice_gen.wav' };
    AudioRecord.init(options);
  }, []);

  const onStartRecord = async () => {
    const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO);
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) return;
    setGeneratedImg(null);
    setTranscription('');
    setIsRecording(true);
    AudioRecord.start();
  };

  const onStopRecord = async () => {
    setIsRecording(false);
    const audioFile = await AudioRecord.stop();
    uploadAudio(audioFile);
  };

  const uploadAudio = async (uri: string) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('meme_audio', {
      uri: Platform.OS === 'android' ? `file://${uri}` : uri,
      type: 'audio/wav',
      name: 'voice_gen.wav',
    } as any);

    try {
      const response = await axios.post(`http://192.168.23.68:5000/voice-to-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setGeneratedImg(response.data.image_url);
      setTranscription(response.data.transcription);
    } catch (error) {
      Alert.alert("Erreur", "Génération impossible.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IA Magic Draw 🎨</Text>
      <Text style={styles.subtitle}>Dites à l'IA quoi dessiner !</Text>

      <View style={styles.displayArea}>
        {loading ? (
          <ActivityIndicator size="large" color="#6200ee" />
        ) : generatedImg ? (

<Image 
    key={generatedImg} // Force le rafraîchissement
    source={{ uri: generatedImg }} 
    style={styles.image} 
  />        ) : (
          <Text style={styles.placeholder}>Parlez pour créer une image...</Text>
        )}
      </View>

      {transcription ? <Text style={styles.transcription}>"{transcription}"</Text> : null}

      <TouchableOpacity 
        style={[styles.micButton, isRecording && styles.micActive]}
        onPressIn={onStartRecord}
        onPressOut={onStopRecord}
      >
        <Text style={styles.emoji}>{isRecording ? '⏹️' : '🎤'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#6200ee', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  displayArea: { width: '100%', height: 300, backgroundColor: '#f0f0f0', borderRadius: 20, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', elevation: 5 },
image: {
  width: 300,        // Taille fixe obligatoire
  height: 300,       // Taille fixe obligatoire
  borderRadius: 15,
  backgroundColor: '#e1e1e1', // Un fond gris pour voir si le cadre est là
  resizeMode: 'contain',
},
  placeholder: { color: '#bbb', fontStyle: 'italic' },
  transcription: { marginTop: 15, fontSize: 16, fontWeight: 'bold', color: '#333', textAlign: 'center' },
  micButton: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#6200ee', justifyContent: 'center', alignItems: 'center', marginTop: 30, elevation: 10 },
  micActive: { backgroundColor: '#ff4757' },
  emoji: { fontSize: 30 }
});

export default VoiceImage;
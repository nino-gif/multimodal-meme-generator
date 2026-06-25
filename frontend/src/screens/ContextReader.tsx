import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import Share from 'react-native-share';

const ContextReader = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const analyzeContext = async () => {
    if (text.length < 5) {
      Alert.alert("Info", "Collez un message un peu plus long pour l'analyse.");
      return;
    }

    setLoading(true);
    const SERVER_IP = "192.168.23.68"; // TON IP

    try {
      const response = await axios.post(`http://${SERVER_IP}:5000/context-reader`, {
        context_text: text
      });
      setResult(response.data.ai_suggestion);
    } catch (error) {
      Alert.alert("Erreur", "Le serveur n'a pas pu analyser le texte.");
    } finally {
      setLoading(false);
    }
  };

  const shareResult = () => {
    if (!result) return;
    Share.open({ message: `${result}\n\n(Analyse de contexte par mon IA Master)` });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Context Reader 💬</Text>
      <Text style={styles.subtitle}>Collez une discussion pour générer une réponse meme.</Text>

      <TextInput
        style={styles.input}
        placeholder="Collez ici le texte ou la discussion..."
        placeholderTextColor="#999"
        multiline
        numberOfLines={6}
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.button} onPress={analyzeContext} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>ANALYSER LE CONTEXTE ✨</Text>}
      </TouchableOpacity>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>L'IA suggère ce meme :</Text>
          <Text style={styles.resultText}>{result}</Text>
          <TouchableOpacity onPress={shareResult} style={styles.shareBtn}>
             <Text style={styles.shareBtnText}>Partager la réponse</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#6200ee', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 30 },
  input: {
    width: '100%', backgroundColor: '#f9f9f9', borderRadius: 15, padding: 15,
    borderWidth: 1, borderColor: '#eee', color: '#333', textAlignVertical: 'top', height: 150
  },
  button: {
    backgroundColor: '#6200ee', width: '100%', padding: 18, borderRadius: 12,
    marginTop: 20, alignItems: 'center', elevation: 2
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  resultCard: {
    marginTop: 30, padding: 20, backgroundColor: '#f1f2f6', borderRadius: 15, width: '100%', borderLeftWidth: 5, borderLeftColor: '#03dac6'
  },
  resultLabel: { fontSize: 12, color: '#888', marginBottom: 5 },
  resultText: { fontSize: 18, fontWeight: 'bold', color: '#333', fontStyle: 'italic' },
  shareBtn: { marginTop: 15, alignSelf: 'flex-end' },
  shareBtnText: { color: '#6200ee', fontWeight: 'bold' }
});

export default ContextReader;
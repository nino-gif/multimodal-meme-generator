/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ActivityIndicator, 
  SafeAreaView 
} from 'react-native';
import axios from 'axios';

const App = () => {
  const [serverMessage, setServerMessage] = useState('En attente du test...');
  const [loading, setLoading] = useState(false);

  // ⚠️ REMPLACE PAR TON ADRESSE IP QUE TU AS NOTÉE (ex: 192.168.1.15)
  const SERVER_IP = "192.168.23.68"; 
  const API_URL = `http://${SERVER_IP}:5000/status`;

  const checkConnection = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setServerMessage(response.data.message);
    } catch (error) {
      setServerMessage("Erreur : Impossible de joindre le serveur. Vérifie l'IP et le Wi-Fi.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meme Generator Multimodal</Text>
        <Text style={styles.subtitle}>Projet de Soutenance Master</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Statut du Backend :</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#6200ee" />
          ) : (
            <Text style={styles.message}>{serverMessage}</Text>
          )}
        </View>

        <TouchableOpacity style={styles.button} onPress={checkConnection}>
          <Text style={styles.buttonText}>TESTER LA CONNEXION</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  header: { padding: 30, backgroundColor: '#6200ee', alignItems: 'center' },
  title: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#e1d7ff', fontSize: 14, marginTop: 5 },
  content: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { 
    backgroundColor: 'white', 
    padding: 25, 
    borderRadius: 15, 
    elevation: 5, 
    alignItems: 'center',
    marginBottom: 30 
  },
  cardTitle: { fontSize: 16, color: '#666', marginBottom: 10 },
  message: { fontSize: 18, fontWeight: '500', textAlign: 'center', color: '#333' },
  button: { 
    backgroundColor: '#03dac6', 
    paddingVertical: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    elevation: 2 
  },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});

export default App;
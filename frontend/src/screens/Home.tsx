import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Home = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Générateur de Memes Multimodal (IA) 🤖</Text>
      
      <TouchableOpacity 
        style={styles.menuButton} 
        onPress={() => navigation.navigate('MemeEditor')}
      >
        <Text style={styles.buttonText}>🖼️ Status Remixer (Image)</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.menuButton, { backgroundColor: '#6200ee' }]} 
        onPress={() => navigation.navigate('VoiceMeme')}
      >
        <Text style={styles.buttonText}>🎤 Voice-to-Meme (Audio)</Text>
      </TouchableOpacity>

        <TouchableOpacity 
  style={[styles.menuButton, { backgroundColor: '#ff9f43' }]} 
  onPress={() => navigation.navigate('ContextReader')}
>
  <Text style={styles.buttonText}>💬 Context Reader (Texte)</Text>
</TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 40, color: '#333' },
  menuButton: { width: '100%', padding: 20, borderRadius: 15, backgroundColor: '#03dac6', marginBottom: 20, alignItems: 'center', elevation: 3 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default Home;
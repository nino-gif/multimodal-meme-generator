// premier ecran
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import axios from 'axios';
import Share from 'react-native-share';

const { width } = Dimensions.get('window');

const MemeEditor = () => {
  // --- ÉTATS (STATES) ---
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [memeText, setMemeText] = useState<string | null>(null); // ✅ Ajouté pour corriger l'erreur rouge
  const [loading, setLoading] = useState(false);

  // --- FONCTION : CHOISIR UNE IMAGE ---
  const pickImage = () => {
    launchImageLibrary(
      { mediaType: 'photo', quality: 1, includeBase64: false },
      (response: ImagePickerResponse) => {
        if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setSelectedImage(uri || null);
          setMemeText(null); // On réinitialise le texte si on change d'image
        }
      }
    );
  };

  // --- FONCTION : GÉNÉRER LE MEME (APPEL BACKEND) ---
  const generateMeme = async () => {
    if (!selectedImage) return;

    setLoading(true);
    const SERVER_IP = "192.168.23.68"; // Ton IP
    const API_URL = `http://${SERVER_IP}:5000/upload-image`;

    const formData = new FormData();
    formData.append('meme_image', {
      uri: selectedImage,
      type: 'image/jpeg',
      name: 'meme_photo.jpg',
    } as any);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // ✅ On enregistre le texte de l'IA dans l'état
      setMemeText(response.data.ai_suggestion); 
      Alert.alert("IA", "Meme généré avec succès !");
    } catch (error) {
      console.error(error);
      Alert.alert("Erreur", "Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  // --- FONCTION : PARTAGER LE MEME ---
  const shareMeme = async () => {
    if (!selectedImage || !memeText) return;

    const shareOptions = {
      title: 'Mon Meme Master',
      message: `${memeText}\n\nGénéré par mon IA !`,
      url: selectedImage,
    };

    try {
      await Share.open(shareOptions);
    } catch (error) {
      console.log('Erreur partage:', error);
    }
  };

  // --- RENDU (UI) ---
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status Remixer ✨</Text>
      <Text style={styles.description}>Prenez une photo et laissez l'IA faire l'humour.</Text>

      {/* Zone d'affichage du Meme */}
      <View style={styles.imageContainer}>
        {selectedImage ? (
          <View style={styles.memeWrapper}>
            <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
            {memeText && (
              <View style={styles.textOverlay}>
                <Text style={styles.memeTextDisplay}>{memeText}</Text>
              </View>
            )}
            {loading && <ActivityIndicator size="large" color="#fff" style={styles.loader} />}
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Aucune image sélectionnée</Text>
          </View>
        )}
      </View>

      {/* Boutons d'action */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
          <Text style={styles.buttonText}>
            {selectedImage ? 'Changer la photo' : 'Choisir une photo'}
          </Text>
        </TouchableOpacity>

        {selectedImage && !memeText && (
          <TouchableOpacity style={styles.primaryButton} onPress={generateMeme} disabled={loading}>
            <Text style={styles.primaryButtonText}>
              {loading ? 'Analyse en cours...' : 'Générer le Meme ✨'}
            </Text>
          </TouchableOpacity>
        )}

        {memeText && (
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: '#25D366' }]} 
            onPress={shareMeme}
          >
            <Text style={styles.primaryButtonText}>PARTAGER SUR WHATSAPP 📱</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#6200ee', marginTop: 20 },
  description: { fontSize: 14, color: '#666', textAlign: 'center', marginVertical: 10 },
  imageContainer: {
    width: width - 40,
    height: width - 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    overflow: 'hidden',
    marginVertical: 20,
    elevation: 5,
  },
  memeWrapper: { width: '100%', height: '100%', justifyContent: 'flex-end', alignItems: 'center' },
  imagePreview: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover' },
  textOverlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 10,
    width: '90%',
    marginBottom: 20,
    borderRadius: 8,
  },
  memeTextDisplay: {
    color: 'white',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  placeholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#aaa' },
  buttonGroup: { width: '100%' },
  primaryButton: { backgroundColor: '#6200ee', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  secondaryButton: { backgroundColor: '#eee', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  primaryButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  buttonText: { color: '#333', fontWeight: '600' },
  loader: { position: 'absolute', top: '45%' }
});

export default MemeEditor;
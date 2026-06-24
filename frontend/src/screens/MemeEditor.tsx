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
} from 'react-native';
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';

const { width } = Dimensions.get('window');

const MemeEditor = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Fonction pour ouvrir la galerie
  const pickImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
        includeBase64: false,
      },
      (response: ImagePickerResponse) => {
        if (response.didCancel) {
          console.log("L'utilisateur a annulé la sélection");
        } else if (response.errorCode) {
          Alert.alert('Erreur', response.errorMessage || 'Une erreur est survenue');
        } else if (response.assets && response.assets.length > 0) {
          // On récupère l'URI de l'image sélectionnée
          const uri = response.assets[0].uri;
          setSelectedImage(uri || null);
        }
      }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status Remixer</Text>
      <Text style={styles.description}>
        Choisissez une photo pour que l'IA génère un meme contextuel.
      </Text>

      {/* Zone d'affichage de l'image */}
      <View style={styles.imageContainer}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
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
            {selectedImage ? 'Changer l\'image' : 'Choisir une photo'}
          </Text>
        </TouchableOpacity>

        {selectedImage && (
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => Alert.alert("IA", "Envoi au backend pour analyse...")}
          >
            <Text style={styles.primaryButtonText}>Générer le Meme ✨</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginVertical: 10,
  },
  imageContainer: {
    width: width - 40,
    height: width - 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
    marginVertical: 20,
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholder: {
    alignItems: 'center',
  },
  placeholderText: {
    color: '#aaa',
    fontSize: 16,
  },
  buttonGroup: {
    width: '100%',
    marginTop: 10,
  },
  secondaryButton: {
    backgroundColor: '#eee',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#333',
    fontWeight: '600',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default MemeEditor;
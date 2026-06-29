import React, { useState, useLayoutEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Modal, 
  TouchableWithoutFeedback, 
  Animated,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_SIZE = width * 0.5; 
const EMPTY_ITEM_SIZE = (width - ITEM_SIZE) / 2;

const Home = ({ navigation }: any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.infoBtn}>
          <Text style={styles.infoBtnText}>Info</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const features = [
    { id: 'left-spacer', type: 'spacer' },
    { id: 'MemeEditor', title: 'Status Remixer', subtitle: '(Image)', emoji: '🖼️', color: '#6200ee' },
    { id: 'VoiceMeme', title: 'Voice-to-Meme', subtitle: '(Vocal)', emoji: '🎤', color: '#03dac6' },
    { id: 'ContextReader', title: 'Context Reader', subtitle: '(Texte)', emoji: '💬', color: '#ff9f43' },
    { id: 'VoiceImage', title: 'IA Magic Draw', subtitle: '(Dessin)', emoji: '🎨', color: '#ff4757' },
    { id: 'right-spacer', type: 'spacer' },
  ];

  return (
    <View style={styles.container}>
      {/* MODAL D'INFO */}
      <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.arrowUp} />
              <Text style={styles.modalTitle}>Guide d'utilisation 💡</Text>
              <View style={styles.infoRow}><Text style={styles.infoText}>🖼️ <Text style={styles.bold}>Status Remixer(Image)</Text> : Analyse d'image(Prenez une photo pour générer un meme).</Text></View>
              <View style={styles.infoRow}><Text style={styles.infoText}>🎤 <Text style={styles.bold}>Voice-to-Meme(Vocal)</Text> : Transcription vocale(Transformez votre voix en texte humoristique).</Text></View>
              <View style={styles.infoRow}><Text style={styles.infoText}>💬 <Text style={styles.bold}>Context Reader(Texte)</Text> : Analyse de texte(Analysez une discussion copiée).</Text></View>
              <View style={styles.infoRow}><Text style={styles.infoText}>🎨 <Text style={styles.bold}>IA Magic Draw</Text> : Dessin par la voix( L'IA dessine ce que vous dites).</Text></View>
              <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButtonText}>J'ai compris</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* SECTION HAUTE */}
      <View style={styles.topSection}>
        <Text style={styles.mainTitle}>Générateur de Memes Multimodal (IA) 🤖</Text>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>L'intelligence artificielle au service de votre humour.</Text>
        </View>
      </View>

      {/* CARROUSEL AVEC TEXTES AJOUTÉS */}
      <View style={styles.carouselSection}>
        <Text style={styles.carouselTitle}>Choisissez votre mode :</Text>
        
        <View style={styles.carouselContainer}>
          <Animated.FlatList
            data={features}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={ITEM_SIZE}
            decelerationRate="fast"
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            renderItem={({ item, index }) => {
              if (item.type === 'spacer') return <View style={{ width: EMPTY_ITEM_SIZE }} />;

              const inputRange = [
                (index - 2) * ITEM_SIZE,
                (index - 1) * ITEM_SIZE,
                index * ITEM_SIZE,
              ];

              const rotateY = scrollX.interpolate({
                inputRange,
                outputRange: ['30deg', '0deg', '-30deg'],
              });

              const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.8, 1, 0.8],
              });

              return (
                <View style={{ width: ITEM_SIZE, alignItems: 'center' }}>
                  <Animated.View style={[
                    styles.card, 
                    { 
                      backgroundColor: item.color,
                      transform: [
                        { perspective: 1000 },
                        { scale }, 
                        { rotateY }
                      ] 
                    }
                  ]}>
                    <TouchableOpacity onPress={() => navigation.navigate(item.id)} style={styles.touchable}>
                      <Text style={styles.emoji}>{item.emoji}</Text>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                    </TouchableOpacity>
                  </Animated.View>
                </View>
              );
            }}
          />
        </View>

        <Text style={styles.swipeHint}>⬅️ Glissez pour choisir vos option ➡️</Text>
      </View>

      {/* FOOTER */}
      <Text style={styles.footerText}>
        Utilisez les options sur l'écran ou le menu en bas pour commencer
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  topSection: { marginTop: 30, alignItems: 'center', paddingHorizontal: 20 },
  mainTitle: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  welcomeCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, elevation: 2, marginTop: 10 },
  welcomeText: { fontSize: 14, textAlign: 'center', color: '#666' },
  
  // Carousel Section
  carouselSection: { marginTop: 25 },
  carouselTitle: { fontSize: 18, fontWeight: 'bold', color: '#6200ee', marginLeft: 30, marginBottom: 10 },
  carouselContainer: { height: 220 },
  swipeHint: { textAlign: 'center', color: '#bbb', fontSize: 12, marginTop: 10 },
  
  card: {
    width: ITEM_SIZE * 0.85,
    height: 180,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  touchable: { alignItems: 'center' },
  emoji: { fontSize: 50, marginBottom: 10 },
  itemTitle: { color: '#fff', fontWeight: 'bold', fontSize: 14, textAlign: 'center' },
  itemSubtitle: { color: '#fff', fontSize: 11 },

  // Footer
  footerText: { 
    position: 'absolute', 
    bottom: 25, 
    width: '80%', 
    alignSelf: 'center', 
    textAlign: 'center', 
    fontSize: 13, 
    color: '#888',
    lineHeight: 18
  },

  // Info Button
  infoBtn: { marginRight: 15, backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 15 },
  infoBtnText: { color: '#6200ee', fontWeight: 'bold' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-start', alignItems: 'flex-end' },
  modalContent: { marginTop: 60, marginRight: 15, width: 260, backgroundColor: 'white', borderRadius: 15, padding: 20 },
  arrowUp: { position: 'absolute', top: -10, right: 20, width: 0, height: 0, borderLeftWidth: 10, borderRightWidth: 10, borderBottomWidth: 10, borderBottomColor: 'white', borderLeftColor: 'transparent', borderRightColor: 'transparent' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#6200ee' },
  infoRow: { marginBottom: 8 },
  infoText: { fontSize: 13, color: '#444' },
  bold: { fontWeight: 'bold' },
  closeButton: { marginTop: 15, backgroundColor: '#6200ee', padding: 10, borderRadius: 10, alignSelf: 'center' },
  closeButtonText: { color: '#fff', fontWeight: 'bold' },
});

export default Home;
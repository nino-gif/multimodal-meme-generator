#  Générateur de Memes Multimodal (IA)

##  Présentation du Projet

L'objectif est de concevoir une application innovante capable de générer du contenu humoristique (memes) en utilisant plusieurs modalités d'entrée : **l'Image, la Voix et le Texte**.

L'application s'appuie sur des modèles d'Intelligence Artificielle de pointe via l'API **Groq** pour garantir une analyse contextuelle rapide et pertinente.

---

##  Fonctionnalités Clés
- **🖼️ Status Remixer (Image)** : Analyse une photo via vision artificielle et génère une légende de meme superposée.
- **🎤 Voice-to-Meme (Audio)** : Transcrit la voix de l'utilisateur (Speech-to-Text) et transforme le discours en blague.
- **💬 Context Reader (Texte)** : Analyse une discussion textuelle pour suggérer une réponse ironique.
- **🎨 IA Magic Draw (Voice-to-Image)** - [BONUS]
Fonctionnalité avancée permettant de générer une image artistique de toute pièce à partir d'une description vocale (Utilisation de **Pollinations AI**).

- **📲 Partage Natif** : Intégration du système de partage Android pour envoyer les memes sur WhatsApp, Telegram, etc.

---

##  Stack Technique
- **Frontend Mobile** : React Native CLI (Architecture Native Android).
- **Backend API** : Node.js & Express.js.
- **Animations** : Animated API (Carrousel 3D avec perspective Y)

- **IA Multimodale** : 
    - **Llama 4 Scout** (Vision & Texte).
    - **Whisper Large V3** (Transcription Audio).
    - **Groq SDK** (Inférence ultra-rapide).
    - **Pollinations.ai** (Génération d'images)

- **Gestion de fichiers** : Multer (Server-side) & React Native FS (Client-side).
- **Navigation** : React Navigation (Stack Navigator).


---

##  Architecture du Projet
L'architecture suit le modèle **Client-Serveur** pour garantir la sécurité des clés d'API et déporter la puissance de calcul vers le backend.

```text
/multimodal-meme-generator
├── /backend
│   ├── /uploads       # Stockage temporaire des fichiers multimédias
│   ├── index.js       # Serveur Express & Orchestration IA
│   └── .env           # Variables d'environnement
└── /frontend
    ├── src/screens    # Logique des 4 modalités + Accueil
    ├── App.tsx        # Navigation et Point d'entrée
    └── index.js       # Configuration globale
```
---

##  Installation et Configuration

### 1. Prérequis
- Node.js (v18+)
- Android Studio & SDK Android
- Une clé API Groq

### 2. Configuration du Backend
1. Allez dans le dossier `backend` : `cd backend`
2. Installez les dépendances : `npm install`
3. Créez un fichier `.env` :
   ```env
   PORT=5000
   GROQ_API_KEY=votre_cle_ici

 **Commande pour lancer votre cerveur**: node index.js

### 3. Configuration du Frontend
cd frontend
npm install
 **Note : Vérifiez l'adresse IP dans les fichiers screens/**
**lancer votre application**:npx react-native run-android

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Groq = require("groq-sdk");

// 1. Initialisation de l'IA Groq
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 2. Initialisation du serveur Express
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// 4. Configuration de Multer (Stockage des images localement)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// 5. Route principale : Réception d'image + Analyse IA Groq
app.post('/upload-image', upload.single('meme_image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('Aucun fichier reçu.');
  }

  try {
    console.log("Image reçue :", req.file.filename);
    
    // Chemin de l'image enregistrée
    const imagePath = req.file.path;
    // Conversion de l'image en Base64 pour l'envoyer à l'IA
    const imageBase64 = fs.readFileSync(imagePath).toString('base64');

    console.log("Appel à Groq (Llama 3 Vision)...");

    const chatCompletion = await groq.chat.completions.create({
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "Analyse cette image et génère une légende de meme très courte (moins de 10 mots) et drôle en français. Sois sarcastique ou ironique. Réponds UNIQUEMENT avec la légende."
        },
        {
          "type": "image_url",
          "image_url": {
            "url": `data:image/jpeg;base64,${imageBase64}`,
          }
        }
      ]
    }
  ],
  "model": "meta-llama/llama-4-scout-17b-16e-instruct", // LE NOUVEAU NOM ICI
  "temperature": 0.7,
});

    const aiMessage = chatCompletion.choices[0].message.content;
    console.log("Légende générée :", aiMessage);

    // Réponse au frontend
    res.json({
      message: "Analyse réussie",
      ai_suggestion: aiMessage.toUpperCase(), // On met en majuscules pour le style meme
      filename: req.file.filename
    });

  } catch (error) {
    console.error("Erreur lors de l'analyse Groq:", error);
    res.status(500).json({ 
        error: "L'IA n'a pas pu traiter l'image.",
        details: error.message 
    });
  }
});

// 6. Test de santé du serveur
app.get('/status', (req, res) => {
    res.json({ status: "En ligne", engine: "Groq Llama 3" });
});

// Route pour lister les modèles disponibles (Diagnostic Master)
app.get('/list-models', async (req, res) => {
  try {
    const models = await groq.models.list();
    res.json(models);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Démarrage
app.listen(PORT, () => {
  console.log(`🚀 Serveur Master prêt sur http://localhost:${PORT}`);
});
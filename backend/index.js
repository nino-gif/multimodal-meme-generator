require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Groq = require("groq-sdk");

// 1. Initialisation
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const app = express();
const PORT = process.env.PORT || 5000;

// 2. Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// 3. Configuration Multer (Stockage des fichiers)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// --- ROUTE 1 : GÉNÉRATEUR PAR IMAGE ---
app.post('/upload-image', upload.single('meme_image'), async (req, res) => {
  if (!req.file) return res.status(400).send('Aucun fichier reçu.');
  try {
    const imageBase64 = fs.readFileSync(req.file.path).toString('base64');
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Génère une légende de meme courte et drôle en français pour cette image. Réponds uniquement avec la légende." },
            { type: "image_url", image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
          ]
        }
      ],
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
    });
    res.json({ ai_suggestion: completion.choices[0].message.content.toUpperCase() });
  } catch (error) {
    console.error("Erreur Image:", error.message);
    res.status(500).json({ error: "Erreur IA Image" });
  }
});

// --- ROUTE 2 : VOICE-TO-MEME (AUDIO) ---
app.post('/voice-to-meme', upload.single('meme_audio'), async (req, res) => {
  if (!req.file) return res.status(400).send('Aucun fichier audio reçu.');

  try {
    console.log("Audio reçu :", req.file.filename);
    const audioPath = req.file.path;

    // 1. Transcription (Audio -> Texte)
    console.log("Transcription avec Whisper...");
    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: "whisper-large-v3",
      language: "fr",
    });

    const userText = transcription.text;
    console.log("L'utilisateur a dit :", userText);

    // 2. Génération du Meme (Texte -> Blague)
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `Transforme cette phrase en un meme très court et drôle en français : "${userText}". Réponds uniquement avec le texte du meme.`
        }
      ],
      model: "llama-3.1-8b-instant",
    });

    const aiMeme = chatCompletion.choices[0].message.content;
    console.log("Meme généré :", aiMeme);

    res.json({
      transcription: userText,
      ai_suggestion: aiMeme.toUpperCase()
    });

  } catch (error) {
    console.error("ERREUR DÉTAILLÉE VOICE-TO-MEME :");
    console.error(error.message);
    res.status(500).json({ error: "Lupus technique avec l'audio." });
  }
});

// Route 3 : Analyse de Contexte (Texte)
app.post('/context-reader', async (req, res) => {
  const { context_text } = req.body;
  if (!context_text) return res.status(400).send('Aucun texte reçu.');

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `Voici une discussion ou un texte : "${context_text}". Analyse le ton et génère un texte de meme ou une réponse ironique très courte pour réagir à cela. Réponds uniquement avec le texte.`
        }
      ],
      model: "llama-3.1-8b-instant",
    });

    res.json({
      ai_suggestion: chatCompletion.choices[0].message.content.toUpperCase()
    });

  } catch (error) {
    res.status(500).json({ error: "Erreur analyse texte" });
  }
});

// --- ROUTE BONUS : VOICE-TO-IMAGE ---
app.post('/voice-to-image', upload.single('meme_audio'), async (req, res) => {
  if (!req.file) return res.status(400).send('Aucun audio reçu.');

  try {
    const audioPath = req.file.path;

    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: "whisper-large-v3",
      language: "fr",
    });

    // --- LA CORRECTION EST ICI ---
    // .trim() enlève les espaces au début et à la fin
    // .replace(/[^\w\s]/gi, '') enlève les points ou caractères bizarres
    let promptText = transcription.text.trim().replace(/\./g, ''); 
    
    console.log("Texte nettoyé :", promptText);

    const finalPrompt = encodeURIComponent(promptText);
    
    // On change le domaine pour "image.pollinations.ai"
// On ajoute un "seed" aléatoire pour éviter que le téléphone n'affiche 
// toujours la même image (problème de cache)
const seed = Math.floor(Math.random() * 999999);
const imageUrl = `https://image.pollinations.ai/prompt/${finalPrompt}?width=512&height=512&nologo=true&seed=${seed}`;

console.log("URL Directe :", imageUrl);

    res.json({
      transcription: promptText,
      image_url: imageUrl
    });

  } catch (error) {
    console.error("Erreur Bonus:", error.message);
    res.status(500).json({ error: "Erreur lors de la génération" });
  }
});

// --- ROUTE 3 : STATUT ET MODÈLES ---
app.get('/status', (req, res) => {
  res.json({ status: "En ligne", engine: "Groq Multimodal" });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur Master prêt sur http://localhost:${PORT}`);
});
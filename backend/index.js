require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Route test pour vérifier que le téléphone communique bien avec le PC
app.get('/status', (req, res) => {
  res.json({ 
    message: "Le serveur est prêt pour la soutenance !",
    time: new Date().toLocaleTimeString()
  });
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
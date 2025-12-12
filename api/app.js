import express from 'express';
import cardRoutes from './routes/card.routes.js';  // <-- Vérifie cette ligne

const app = express();
app.use(express.json());  // Middleware pour parser le JSON

// Montage des routes pour les cartes
app.use('/cards', cardRoutes);  // <-- Vérifie cette ligne

// Middleware 404 (doit être en dernier)
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on PORT: ${PORT}`);
});

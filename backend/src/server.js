require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors()); // Zezwól na zapytania z innych portów (np. z Vite)

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Połączenie z MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('Połączono z MongoDB Atlas! 🍃'))
    .catch(err => console.error('Błąd połączenia z MongoDB:', err));

const todoRoutes = require('./routes/todoRoutes');

// Middleware do parsowania JSON
app.use(express.json());

// --- API ROUTES ---
app.use('/api/todos', todoRoutes);

// Pierwsza trasa (Strona główna)
app.get('/', (req, res) => {
    res.send('Cześć! Twoje API Todo (Refaktoryzowane) działa! 🚀');
});

// Uruchomienie serwera
app.listen(PORT, () => {
    console.log(`Serwer wystartował na http://localhost:${PORT}`);
});

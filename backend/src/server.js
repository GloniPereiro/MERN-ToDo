require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Walidacja zmiennych środowiskowych
if (!MONGO_URI) {
    console.error('BŁĄD: Brak zmiennej środowiskowej MONGO_URI');
    process.exit(1);
}

// Połączenie z MongoDB z obsługą błędów
mongoose.connect(MONGO_URI)
    .then(() => console.log('Połączono z MongoDB Atlas! 🍃'))
    .catch(err => {
        console.error('Błąd połączenia z MongoDB:', err);
        process.exit(1);
    });

const todoRoutes = require('./routes/todoRoutes');

// Middleware do parsowania JSON
app.use(express.json());

// --- API ROUTES ---
app.use('/api/todos', todoRoutes);

// Pierwsza trasa (Strona główna)
app.get('/', (req, res) => {
    res.send('Cześć! Twoje API Todo (Refaktoryzowane) działa! 🚀');
});

// Middleware do obsługi błędów globalnych
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Coś poszło nie tak!');
});

// Uruchomienie serwera z obsługą błędów
app.listen(PORT, () => {
    console.log(`Serwer wystartował na http://localhost:${PORT}`);
});

// Obsługa błędów zamykania serwera
process.on('SIGINT', async () => {
    console.log('Zamykanie serwera...');
    await mongoose.connection.close();
    process.exit(0);
});
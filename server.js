const express = require('express');
const session = require('express-session');
const path = require('path');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');

const app = express();

connectDB();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(logger);

app.use(session({
    secret: 'super_tajny_klucz_123',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 } 
}));

app.get('/', (req, res) => {
    res.render('index', { user: req.session.playerID });
});

app.use('/', require('./routes/authRoutes'));
app.use('/', require('./routes/gameRoutes'));

app.use((req, res) => {
    res.status(404).render('index', { user: req.session.playerID, error: "404 - Nie znaleziono strony" });
});

const PORT = 3390;
app.listen(PORT, () => {
    console.log(` Serwer  na: http://localhost:${PORT}`);
});
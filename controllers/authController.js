const bcrypt = require('bcryptjs');
const Player = require('../models/Player');

exports.renderRegister = (req, res) => res.render('register', { error: null });

exports.handleRegister = async (req, res) => {
    const { username, password, confirmPassword } = req.body;
    if (password !== confirmPassword) return res.render('register', { error: "Hasła różnią się od siebie" });
    try {
        const passwordHash = await bcrypt.hash(password, 8);
        const newPlayer = new Player({ username, password: passwordHash });
        await newPlayer.save();
        res.redirect('/login');
    } catch (err) {
        res.render('register', { error: "Ta nazwa jest już zajęta" });
    }
};

exports.renderLogin = (req, res) => res.render('login', { error: null });

exports.handleLogin = async (req, res) => {
    const { username, password } = req.body;
    const foundUser = await Player.findOne({ username });
    if (foundUser && await bcrypt.compare(password, foundUser.password)) {
        req.session.playerID = foundUser._id;
        res.redirect('/game');
    } else {
        res.render('login', { error: "Nieprawidłowe dane logowania" });
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/');
};
const Player = require('../models/Player');

exports.getGameData = async (req, res) => {
    try {
        const userData = await Player.findById(req.session.playerID);
        res.render('game', { user: userData });
    } catch (err) {
        res.redirect('/');
    }
};

exports.saveProgress = async (req, res) => {
    const { points, clickValue, autoClickPerSecond } = req.body;
    await Player.findByIdAndUpdate(req.session.playerID, { 
        points: Math.floor(points), 
        clickValue, 
        autoClickPerSecond 
    });
    res.json({ status: "ok" });
};
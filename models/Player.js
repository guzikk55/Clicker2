const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    points: { type: Number, default: 0 },
    clickValue: { type: Number, default: 1 },
    autoClickPerSecond: { type: Number, default: 0 }
});

module.exports = mongoose.model('Player', PlayerSchema);
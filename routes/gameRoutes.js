const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const checkAuth = require('../middleware/authMiddleware');

router.get('/game', checkAuth, gameController.getGameData);
router.post('/save', checkAuth, gameController.saveProgress);

module.exports = router;
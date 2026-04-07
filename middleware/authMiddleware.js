module.exports = (req, res, next) => {
    if (req.session.playerID) return next();
    res.redirect('/login');
};
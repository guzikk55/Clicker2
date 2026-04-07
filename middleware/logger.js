module.exports = (req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} na ${req.url}`);
    next();
};
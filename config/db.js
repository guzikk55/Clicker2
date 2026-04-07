const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/clickerDB');
        console.log("Połączono z MongoDB");
    } catch (err) {
        console.error(" Błąd połączenia z bazą:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
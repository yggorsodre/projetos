const mongoose = require("mongoose");

async function connectDatabase() {
    try {
        const mongoUrl = process.env.MONGO_URL || process.env.DB_URL;

        if (!mongoUrl) {
            throw new Error("Defina MONGO_URL (ou DB_URL) no arquivo .env.");
        }

        await mongoose.connect(mongoUrl);
        console.log("MongoDB conectado com sucesso.");
    } catch (error) {
        console.error("Erro ao conectar no MongoDB:", error.message);
        process.exit(1);
    }
}

module.exports = connectDatabase;

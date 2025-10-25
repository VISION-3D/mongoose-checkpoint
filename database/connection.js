const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Connexion à MongoDB Atlas avec Mongoose
 * Utilise l'URI stocké dans le fichier .env
 * Respecte la consigne : mongoose.connect(<Votre URI>, { useNewUrlParser: true, useUnifiedTopology: true });
 */
const connectDB = async () => {
  try {
    // Connexion exactement comme demandé dans les consignes
    await mongoose.connect(process.env.MONGO_URI, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true 
    });
    console.log(' Connexion à MongoDB Atlas réussie');
  } catch (error) {
    console.error(' Erreur de connexion à MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
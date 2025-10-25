const mongoose = require('mongoose');

/**
 * Prototype de personne comme demandé dans les consignes :
 * - nom : chaîne [obligatoire]
 * - âge : nombre
 * - favoriteFoods : tableau de chaînes
 * 
 * Avec validateurs et valeurs par défaut
 */
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est obligatoire'], // Validation "obligatoire"
    trim: true,
    unique: true // Validateur "unique" comme suggéré
  },
  age: {
    type: Number,
    min: [0, 'L\'âge ne peut pas être négatif'],
    max: [120, 'L\'âge maximum est de 120 ans']
  },
  favoriteFoods: {
    type: [String], // Tableau de chaînes comme demandé (*)
    default: [] // Valeur par défaut
  }
}, {
  timestamps: true // Ajoute createdAt et updatedAt
});

// Création du modèle Person
const Person = mongoose.model('Person', personSchema);

module.exports = Person;
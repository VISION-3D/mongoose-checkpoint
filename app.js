const mongoose = require('mongoose');
const connectDB = require('./database/connection');
const Person = require('./models/Person');

// Variable pour stocker les IDs créés pour les tests suivants
let createdPersonId;
let createdPeopleIds = [];
const createAndSavePerson = async () => {
  try {
    // Création d'une instance de document avec des données sénégalaises
    const person = new Person({
      name: 'Aminata Diop',
      age: 28,
      favoriteFoods: ['Thiébou dieune', 'Yassa poulet', 'Mafé']
    });

    const data = await person.save();
    createdPersonId = data._id;
    console.log(' Personne créée et sauvegardée:', data.name);
    console.log(' Données sauvegardées:', data);
    return data;
  } catch (error) {
    console.error(' Erreur lors de la sauvegarde:', error);
    throw error;
  }
};

//Utilise un tableau de personnes avec des noms sénégalais
const createManyPeople = async () => {
  try {
    const arrayOfPeople = [
      { name: 'Moussa Sarr', age: 35, favoriteFoods: ['Cébujën', 'Thiou', 'Soupe kandia'] },
      { name: 'Fatou Ndiaye', age: 22, favoriteFoods: ['Yassa', 'Pastels', 'Bissap'] },
      { name: 'Ibrahima Fall', age: 45, favoriteFoods: ['Mafé', 'Caldou', 'Dibi'] },
      { name: 'Aïssatou Ba', age: 31, favoriteFoods: ['Accras', 'Boulettes', 'Fruit sec'] },
      { name: 'Omar Diallo', age: 29, favoriteFoods: ['Grillades', 'Poisson braisé', 'Attaya'] }
    ];

    const createdPeople = await Person.create(arrayOfPeople);
    createdPeopleIds = createdPeople.map(p => p._id);
    console.log(` ${createdPeople.length} personnes sénégalaises créées avec Model.create()`);
    return createdPeople;
  } catch (error) {
    console.error(' Erreur création multiple:', error);
    throw error;
  }
};

/**
 * ÉTAPE 4: Utiliser model.find() pour rechercher dans votre base de données
 * Trouver toutes les personnes portant un prénom donné
 */
const findPeopleByName = async (personName) => {
  try {
    // Model.find() -> [Personne] comme indiqué dans les consignes
    const people = await Person.find({ name: personName });
    console.log(` ${people.length} personne(s) trouvée(s) avec le nom "${personName}"`);
    people.forEach(person => {
      console.log(`   - ${person.name}, ${person.age} ans, aime: ${person.favoriteFoods.join(', ')}`);
    });
    return people;
  } catch (error) {
    console.error(' Erreur recherche par nom:', error);
    throw error;
  }
};

/**
 * ÉTAPE 5: Utiliser model.findOne() pour renvoyer un seul document correspondant
 * Trouver une personne qui possède un aliment particulier dans ses favoris
 */
const findOneByFood = async (food) => {
  try {
    // Model.findOne() -> Person comme indiqué dans les consignes
    const person = await Person.findOne({ favoriteFoods: food });
    if (person) {
      console.log(` Personne trouvée qui aime "${food}": ${person.name}`);
      console.log(`   Aliments favoris: ${person.favoriteFoods.join(', ')}`);
    } else {
      console.log(` Aucune personne trouvée qui aime "${food}"`);
    }
    return person;
  } catch (error) {
    console.error(' Erreur recherche par aliment:', error);
    throw error;
  }
};

/**
 * ÉTAPE 6: Utiliser model.findById() pour rechercher votre base de données par _id
 * Trouver la seule personne possédant un identifiant donné
 */
const findPersonById = async (personId) => {
  try {
    // Model.findById() -> Person comme indiqué dans les consignes
    const person = await Person.findById(personId);
    if (person) {
      console.log(` Personne trouvée par ID ${personId}: ${person.name}`);
    } else {
      console.log(` Aucune personne trouvée avec l'ID ${personId}`);
    }
    return person;
  } catch (error) {
    console.error(' Erreur recherche par ID:', error);
    throw error;
  }
};

/**
 * ÉTAPE 7: Effectuer des mises à jour classiques en exécutant Rechercher, Modifier, puis Enregistrer
 * Ajouter "hamburger" à la liste des aliments préférés
 */
const findEditSave = async (personId) => {
  try {
    // Étape 1: Rechercher la personne par ID
    const person = await Person.findById(personId);
    
    if (person) {
      // Étape 2: Modifier - ajouter "hamburger" aux aliments favoris
      person.favoriteFoods.push('hamburger');
      
      /**
       * IMPORTANT: Comme mentionné dans les consignes, si favoriteFoods est de type mixte,
       * on doit marquer le champ comme modifié manuellement
       */
      person.markModified('favoriteFoods');
      
      // Étape 3: Enregistrer avec async/await
      const updatedPerson = await person.save();
      console.log(' Personne mise à jour (find-edit-save):', updatedPerson.name);
      console.log(' Nouveaux aliments favoris:', updatedPerson.favoriteFoods.join(', '));
      return updatedPerson;
    } else {
      console.log(` Personne non trouvée avec l'ID ${personId}`);
      return null;
    }
  } catch (error) {
    console.error(' Erreur mise à jour classique:', error);
    throw error;
  }
};

/**
 * ÉTAPE 8: Effectuer de nouvelles mises à jour sur un document avec model.findOneAndUpdate()
 * Rechercher une personne par nom et définir l'âge à 20 ans
 */
const updateAgeByName = async (personName, newAge) => {
  try {
    /**
     * Utilisation de findOneAndUpdate() avec l'option {new: true}
     * comme recommandé dans les consignes pour retourner le document modifié
     */
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName }, // Condition de recherche
      { age: newAge }, // Données à mettre à jour
      { new: true } // Option pour retourner le document modifié
    );
    
    if (updatedPerson) {
      console.log(` Âge de ${personName} mis à jour à ${newAge} ans`);
    } else {
      console.log(` ${personName} non trouvé pour la mise à jour`);
    }
    
    return updatedPerson;
  } catch (error) {
    console.error(' Erreur mise à jour par nom:', error);
    throw error;
  }
};

/**
 * ÉTAPE 9: Supprimer un document avec model.findByIdAndRemove()
 * Supprimer une personne en utilisant son identifiant
 */
const deletePersonById = async (personId) => {
  try {
    // Utilisation de findByIdAndRemove() comme demandé
    const deletedPerson = await Person.findByIdAndRemove(personId);
    
    if (deletedPerson) {
      console.log(` Personne supprimée: ${deletedPerson.name}`);
    } else {
      console.log(` Aucune personne trouvée avec l'ID ${personId} pour suppression`);
    }
    
    return deletedPerson;
  } catch (error) {
    console.error(' Erreur suppression par ID:', error);
    throw error;
  }
};

/**
 * ÉTAPE 10: Supprimer de nombreux documents avec model.deleteMany()
 * CORRECTION: Utilisation de deleteMany() au lieu de remove() (déprécié)
 */
const deleteManyPeople = async (nameToDelete) => {
  try {
    /**
     * CORRECTION: Model.remove() est déprécié, on utilise deleteMany()
     * Cela renvoie un objet JSON avec le résultat de l'opération
     */
    const result = await Person.deleteMany({ name: nameToDelete });
    console.log(` ${result.deletedCount} personne(s) nommée(s) "${nameToDelete}" supprimée(s)`);
    return result;
  } catch (error) {
    console.error(' Erreur suppression multiple:', error);
    throw error;
  }
};

/**
 * ÉTAPE 11: Aides à la recherche en chaîne pour affiner les résultats de recherche
 * Trouver des personnes qui aiment les burritos, trier, limiter, masquer l'âge
 */
const chainSearchQuery = async () => {
  try {
    /**
     * Enchaînement .find(), .sort(), .limit(), .select(), puis .exec()
     * avec le rappel passé à exec() comme demandé
     */
    const data = await Person
      .find({ favoriteFoods: 'Yassa' }) // Recherche des personnes qui aiment Yassa
      .sort({ name: 1 }) // Tri par nom croissant
      .limit(2) // Limite à 2 résultats
      .select('-age') // Masque l'âge (exclut le champ age)
      .exec(); // Exécute la requête
    
    console.log(` ${data.length} personne(s) trouvée(s) qui aime(nt) le Yassa (recherche avancée):`);
    data.forEach(person => {
      console.log(`   - ${person.name} (aliments favoris: ${person.favoriteFoods.join(', ')})`);
    });
    
    return data;
  } catch (error) {
    console.error(' Erreur recherche chaînée:', error);
    throw error;
  }
};

/**
 * FONCTION PRINCIPALE qui exécute toutes les étapes dans l'ordre
 */
const main = async () => {
  try {
    console.log('🇸🇳 DÉMARRAGE DU PROJET MONGOOSE AVEC DES NOMS SÉNÉGALAIS\n');
    
    // ÉTAPE 1: Connexion à la base de données
    console.log('CONNEXION À LA BASE DE DONNÉES');
    await connectDB();
    
    // Nettoyer la collection avant de commencer
    await Person.deleteMany({});
    console.log('  Collection nettoyée pour partir de zéro\n');

    // ÉTAPE 2: Créer et enregistrer un enregistrement
    console.log('  CRÉATION D\'UNE PERSONNE (document.save())');
    await createAndSavePerson();
    
    // ÉTAPE 3: Créer plusieurs enregistrements
    console.log('\n  CRÉATION MULTIPLE (Model.create())');
    await createManyPeople();
    
    // ÉTAPE 4: Recherche par nom
    console.log('\n  RECHERCHE PAR NOM (Model.find())');
    await findPeopleByName('Fatou Ndiaye');
    
    // ÉTAPE 5: Recherche par aliment favori
    console.log('\n  RECHERCHE PAR ALIMENT (Model.findOne())');
    await findOneByFood('Thiébou dieune');
    
    // ÉTAPE 6: Recherche par ID
    console.log('\n  RECHERCHE PAR ID (Model.findById())');
    if (createdPersonId) {
      await findPersonById(createdPersonId);
    }
    
    // ÉTAPE 7: Mise à jour classique (Find-Edit-Save)
    console.log('\n  MISE À JOUR CLASSIQUE (Find-Edit-Save)');
    if (createdPersonId) {
      await findEditSave(createdPersonId);
    }
    
    // ÉTAPE 8: Mise à jour avec findOneAndUpdate
    console.log('\n  MISE À JOUR AVEC findOneAndUpdate()');
    await updateAgeByName('Moussa Sarr', 20);
    
    // ÉTAPE 9: Supprimer par ID
    console.log('\n  SUPPRESSION PAR ID (findByIdAndRemove)');
    if (createdPeopleIds.length > 0) {
      await deletePersonById(createdPeopleIds[0]);
    }
    
    // ÉTAPE 10: Supprimer plusieurs documents
    console.log('\n  SUPPRESSION MULTIPLE (Model.deleteMany())');
    // Créons d'abord une personne nommée "Aminata" pour tester la suppression
    const testPerson = await Person.create({ 
      name: 'Aminata', 
      age: 25, 
      favoriteFoods: ['Poisson'] 
    });
    await deleteManyPeople('Aminata');
    
    // ÉTAPE 11: Recherche avancée avec chaînage
    console.log('\n  RECHERCHE AVANCÉE AVEC CHAÎNAGE');
    await chainSearchQuery();
    
    console.log('\n TOUTES LES CONSIGNES ONT ÉTÉ RESPECTÉES AVEC SUCCÈS!');
    console.log('🇸🇳 Projet Mongoose avec noms sénégalais terminé!');
    
  } catch (error) {
    console.error('\n ERREUR CRITIQUE:', error);
  } finally {
    // Fermer la connexion à la fin
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      console.log('\n🔌 Connexion à la base de données fermée');
    }
  }
};

// Lancement de l'application
main();
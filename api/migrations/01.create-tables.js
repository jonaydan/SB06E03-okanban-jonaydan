import { sequelize } from "../models/index.js"

await sequelize.drop() // Supprime les tables de la BDD
await sequelize.sync() // Synchronise avec la nouvelle configuration
console.log("Base donnée synchronisé avec succès !!!")
await sequelize.close() // Ferme la connexion

import { sequelize } from "../models/index.js"

await sequelize.drop() // Supprime les tables de la BDD
await sequelize.sync() // Synchronise avec la nouvelle configuration
console.log("Base donnée synchronisé avec succès !!!")
await sequelize.close() // Ferme la connexion



await queryInterface.createTable('Tags', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true,
  },
  color: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  createdAt: {
    type: Sequelize.DATE,
    allowNull: false,
  },
  updatedAt: {
    type: Sequelize.DATE,
    allowNull: false,
  },
});

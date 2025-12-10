import { DataTypes } from 'sequelize';
import sequelize from './sequelize.client.js';

// Création du modèle pour Tag
const Tag = sequelize.define(
  'Tag',
  {
    name: {
      type: DataTypes.STRING(255),
      allowNull: false, // Obligatoire
    },
    color: {
      type: DataTypes.STRING(7),
      allowNull: true, // Facultatif
    }
  },
);

export default Tag
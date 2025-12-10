import { DataTypes } from 'sequelize';
import sequelize from './sequelize.client.js';

// Création du modèle pour List
const List = sequelize.define(
  'List',
  {
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }
  },
);

export default List
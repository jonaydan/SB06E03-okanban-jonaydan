import { DataTypes } from 'sequelize';
import sequelize from './sequelize.client.js';

// Création du modèle pour Card
const Card = sequelize.define(
  'Card',
  {
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING(7),
      allowNull: true,
    },
    position: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
  },
);

export default Card
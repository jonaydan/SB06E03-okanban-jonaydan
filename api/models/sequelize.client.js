import { Sequelize } from 'sequelize';
import "dotenv/config"

const sequelize = new Sequelize(process.env.DB_CONNECT)

try {
  await sequelize.authenticate(); // Connexion à la Base de donnée
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

export default sequelize
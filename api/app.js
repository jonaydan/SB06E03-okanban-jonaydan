import express from 'express'
import "dotenv/config"
import listRoutes from "./routes/list.routes.js"
import cardRoutes from "./routes/card.routes.js"
import tagRoutes from "./routes/tag.routes.js"
import { errorHandler, notFoundHandler } from './middlewares/common.middleware.js'

const app = express();

// Middleware pour parser le JSON
app.use(express.json())

// Appels à nos routes
app.use('/lists', listRoutes)
app.use('/cards', cardRoutes)
app.use('/tags', tagRoutes)

// Gestionnaire des erreurs 404
app.use(notFoundHandler)

// Gestionnaire des erreurs 500
app.use(errorHandler)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`Server listening on PORT: \${PORT}\`);
});

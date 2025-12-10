import express from 'express'
import "dotenv/config"
import listRoutes from "./routes/list.routes.js"
import { errorHandler } from './middlewares/common.middleware.js'

const PORT = process.env.PORT
const app = express()

// Appels à nos routes
app.use(express.json())
app.use('/lists', listRoutes)

// Gestionnaire des erreurs 500
app.use(errorHandler)

app.listen(PORT, () => console.log(`Server listening on PORT: ${PORT}`))
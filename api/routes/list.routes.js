import express from 'express'
import { getAll, getById, create, getAllById, update, updateById, deleteById } from '../controllers/list.controller.js'
import { validateId } from '../middlewares/common.middleware.js'
import { validateListCreation, validatCardupdate, validateListUpdate } from '../middlewares/list.middleware.js'

const router = express.Router()

// Mes routes
router.get('/', getAll) // Récupération de toutes les listes
router.get('/:id', validateId, getById) // Récupération d'une liste précise 
router.post('/', validateListCreation, create) // Création d'une liste
router.patch('/:id', validateId, validateListUpdate, updateById) // Modification d'une liste (partiellement ou entièrement)
router.delete('/:id', validateId, deleteById) // Suppression d'une liste

export default router
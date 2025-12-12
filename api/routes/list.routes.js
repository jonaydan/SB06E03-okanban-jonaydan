import express from 'express'
import { getAll, getById, create, updateById, deleteById } from '../controllers/list.controller.js';
import { validateId } from '../middlewares/common.middleware.js'
import { validateListCreation, validateListUpdate } from '../middlewares/list.middleware.js'

const router = express.Router()

// Mes routes 
router.get('/', getAll);                // GET /lists
router.get('/:id', getById);            // GET /lists/:id
router.post('/', create);               // POST /lists
router.patch('/:id', updateById);       // PATCH /lists/:id
router.delete('/:id', deleteById);      // DELETE /lists/:id



export default router
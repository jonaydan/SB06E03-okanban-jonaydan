import { Router } from 'express';
import { getAll, getById, create, update, deleteById, getAllByListId } from '../controllers/card.controller.js';
import { validateId } from '../middlewares/common.middleware.js';
import { validateCardCreation, validateCardUpdate } from '../middlewares/card.middleware.js';

const router = Router();

router.get('/', getAll);
router.get('/list/:id', validateId, getAllByListId);  // ⚠️ AVANT /:id pour éviter le conflit
router.get('/:id', validateId, getById);
router.post('/', validateCardCreation, create);
router.put('/:id', validateId, validateCardUpdate, update);
router.delete('/:id', validateId, deleteById);

export default router;

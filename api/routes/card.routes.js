import { Router } from 'express';
import { getAll, getById, create, update, deleteById, getAllByListId } from '../controllers/card.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/list/:id', getAllByListId);  // ⚠️ AVANT /:id pour éviter le conflit
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', deleteById);

export default router;

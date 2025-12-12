import { Router } from 'express';
import { cardController } from '../controllers/card.controller.js';

const router = Router();

router.get('/', cardController.getAll);
router.get('/by-list/:id', cardController.getAllByListId);  // Route spécifique AVANT la route générique
router.get('/:id', cardController.getById);  // Route générique APRÈS
router.post('/', cardController.create);
router.patch('/:id', cardController.updateById);
router.delete('/:id', cardController.deleteById);

export default router;
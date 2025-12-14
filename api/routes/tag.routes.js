import { Router } from 'express';
import { getAll, create, getById, addTagToCard, removeTagFromCard } from '../controllers/tag.controller.js';

const router = Router();

router.get('/', getAll);
router.post('/', create);
router.get('/:id', getById);

// Routes pour les associations tag-card
router.put('/:tagId/cards/:cardId', addTagToCard);
router.delete('/:tagId/cards/:cardId', removeTagFromCard);

export default router;

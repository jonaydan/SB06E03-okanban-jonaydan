import { Card } from '../models/index.js';

export const cardController = {
  getAll: async (req, res) => {
    try {
      const cards = await Card.findAll();
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const card = await Card.findByPk(id);
      if (!card) {
        return res.status(404).json({ error: 'Carte non trouvée' });
      }
      res.json(card);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getAllByListId: async (req, res) => {
    try {
      const { id } = req.params;
      const cards = await Card.findAll({ where: { list_id: id } });
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const { content, position, color, list_id } = req.body;
      const card = await Card.create({ content, position, color, list_id });
      res.status(201).json(card);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  updateById: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Card.update(req.body, { where: { id } });
      if (!updated) {
        return res.status(404).json({ error: 'Carte non trouvée' });
      }
      const updatedCard = await Card.findByPk(id);
      res.json(updatedCard);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  deleteById: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Card.destroy({ where: { id } });
      if (!deleted) {
        return res.status(404).json({ error: 'Carte non trouvée' });
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};


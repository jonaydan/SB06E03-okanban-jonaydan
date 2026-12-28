import Tag from '../models/tag.model.js';

export const getAll = async (req, res, next) => {
  try {
    const tags = await Tag.findAll();
    res.json(tags);
  } catch (error) {
    // Sans try/catch, une erreur de base devenait une rejection non gérée
    // et la requête ne recevait aucune réponse.
    next(error);
  }
};

export const create = async (req, res) => {
  try {
    const tag = await Tag.create(req.body);
    res.status(201).json(tag);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Ce nom de tag existe déjà' });
    }
    res.status(400).json({ error: error.message });
  }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tag = await Tag.findByPk(id);
    if (!tag) {
      return res.status(404).json({ error: 'Tag non trouvé' });
    }
    res.json(tag);
  } catch (error) {
    next(error);
  }
};

// Associer un tag à une carte
export const addTagToCard = async (req, res) => {
  try {
    const { tagId, cardId } = req.params;
    const tag = await Tag.findByPk(tagId);
    if (!tag) {
      return res.status(404).json({ error: 'Tag non trouvé' });
    }
    await tag.addCard(cardId);
    res.status(200).json({ message: 'Tag associé à la carte avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Dissocier un tag d'une carte
export const removeTagFromCard = async (req, res) => {
  try {
    const { tagId, cardId } = req.params;
    const tag = await Tag.findByPk(tagId);
    if (!tag) {
      return res.status(404).json({ error: 'Tag non trouvé' });
    }
    await tag.removeCard(cardId);
    res.status(200).json({ message: 'Tag dissocié de la carte avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

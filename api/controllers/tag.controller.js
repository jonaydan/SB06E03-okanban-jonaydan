import Tag from '../models/tag.model.js';

export const getAll = async (req, res) => {
  const tags = await Tag.findAll();
  res.json(tags);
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

export const getById = async (req, res) => {
  const { id } = req.params;
  const tag = await Tag.findByPk(id);
  if (!tag) {
    return res.status(404).json({ error: 'Tag non trouvé' });
  }
  res.json(tag);
};

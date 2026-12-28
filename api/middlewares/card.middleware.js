import joi from "joi"
import { StatusCodes } from "http-status-codes"



export function validateCardCreation(req, res, next) {

    // Sema JOI

    const createCardSchema = joi.object({
        content: joi.string().required(),
        position: joi.number().integer().required(),
        list_id: joi.number().integer().required(),
        color: joi.string().min(7).max(7).required()

    })
    // Validation du Schéma
    const validation = createCardSchema.validate(req.body)
    if(validation.error) {
        res.status(StatusCodes.BAD_REQUEST).json(validation.error)
        return
    }

    next()
    
}
// Mise à jour partielle (PATCH/PUT) : tous les champs sont optionnels,
// mais s'ils sont fournis ils doivent avoir le bon type.
export const validateCardUpdate = (req, res, next) => {
  const { content, position, list_id, color } = req.body;

  if (content !== undefined && (typeof content !== 'string' || content.trim() === '')) {
    return res.status(400).json({ error: 'Le contenu de la carte est requis' });
  }
  if (position !== undefined && !Number.isInteger(position)) {
    return res.status(400).json({ error: 'La position doit être un entier' });
  }
  if (list_id !== undefined && !Number.isInteger(list_id)) {
    return res.status(400).json({ error: 'list_id doit être un entier' });
  }
  if (color !== undefined && (typeof color !== 'string' || color.length !== 7)) {
    return res.status(400).json({ error: 'La couleur doit faire 7 caractères (ex: #ffffff)' });
  }

  next();
};





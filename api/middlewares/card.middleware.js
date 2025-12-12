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
export const validateCardUpdate = (req, res, next) => {
  const { content, position, ListId } = req.body;
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ error: 'Le contenu de la carte est requis' });
  }
  next();
};





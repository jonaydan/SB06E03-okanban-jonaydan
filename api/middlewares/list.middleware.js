import Joi from "joi"
import { StatusCodes } from "http-status-codes"

export function validateListCreation(req, res, next) {

    // Schéma JOI
    const createListSchema = Joi.object({
        title: Joi.string().required(),
        position: Joi.number().required()
    })

    // Validation du Schéma
    const validation = createListSchema.validate(req.body)
    if(validation.error) {
        res.status(StatusCodes.BAD_REQUEST).json(validation.error)
        return
    }

    next()

}

export function validateListUpdate(req, res, next) {

    // Schéma JOI
    const updateListSchema = Joi.object({
        title: Joi.string(),
        position: Joi.number()
    })

    // Validation du Schéma
    const validation = updateListSchema.validate(req.body)
    if(validation.error) {
        res.status(StatusCodes.BAD_REQUEST).json(validation.error)
        return
    }

    next()

}
import { Card } from '../models/index.js'
import { BaseController } from './base.controller.js'
import { StatusCodes } from 'http-status-codes'

class CardController extends BaseController {
    constructor() {
        super(Card)
    }

    async getAllByListId(req, res, next) {
        const list_id = parseInt(req.params.id)

        try {
            // On n'accepte que les relations connues dans `include` :
            // passer req.query.include brut à Sequelize permet de faire échouer
            // la requête (voire d'injecter des options) depuis l'URL.
            const allowedIncludes = ['List', 'Tags']
            const include = allowedIncludes.includes(req.query.include) ? req.query.include : undefined
            const cards = await this.model.findAll({
                where: { list_id },
                include
            })
            res.status(StatusCodes.OK).json(cards)
        } catch (error) {
            next(error)
        }
    }
}

const oCardController = new CardController()

export const getAll = oCardController.getAll.bind(oCardController)
export const getById = oCardController.getById.bind(oCardController)
export const getAllByListId = oCardController.getAllByListId.bind(oCardController)
export const create = oCardController.create.bind(oCardController)
export const update = oCardController.update.bind(oCardController)
export const deleteById = oCardController.deleteById.bind(oCardController)

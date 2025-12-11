import { Card } from '../models/index.js'
import { StatusCodes } from 'http-status-codes'

// Récupération de toutes les cards
export async function getAll(req, res, next) {
    try {
        const cards = await Card.findAll()
        res.status(StatusCodes.OK).json(cards)
    } catch (error) {
        next(error)
    }

}

// Récupération de toutes les cards qui sont dans une liste définie
export async function getAllByListId(req, res, next) {
    const list_id = req.params.id

    try {
        const cards = await Card.findAll({
            where: { list_id },
            include: req.query.include ?? ""
        })
        res.status(StatusCodes.OK).json(cards)
    } catch (error) {
        next(error)
    }
}

export async function getById(req, res, next) {
    const id = parseInt(req.params.id)
    try {
        const card = await Card.findByPk(id)
        if (!card) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: 'Card not found' })
        }
        res.status(StatusCodes.OK).json(card)
    } catch (error) {
        next(error)
    }
}

// Création d'une card
export async function create(req, res, next) {
    try {
        const card = await Card.create(req.body)
        res.status(StatusCodes.CREATED).json(card)
    } catch (error) {
        next(error)
    }
}
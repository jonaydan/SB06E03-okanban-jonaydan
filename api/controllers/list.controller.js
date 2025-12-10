import { List } from '../models/index.js'
import { StatusCodes } from 'http-status-codes'

// Récupération de toutes les listes
export async function getAll(req, res, next) {
    try {
        const lists = await List.findAll()
        res.status(StatusCodes.OK).json(lists)
    } catch(error) {
        // res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({error})
        next()
    }
}

// Récupération d'une seule liste
export async function getById(req, res) {

    try {
        const list = await List.findByPk(req.params.id)
        if(!list) {
            return res.status(404).json({error: "List not found"})
        }
        res.status(StatusCodes.OK).json(list)
    } catch(error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({error})
    }

}

// Création d'une liste
export async function create(req, res) {
    try {
        const list = await List.create(req.body)
        res.status(StatusCodes.OK).json(list)
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({error})
    }
}

// Mise à jour d'une liste
export async function updateById(req, res) {
    const id = req.params.id

    try {
        const [ updatedCount, updatedList ] = await List.update(req.body, {
            where: {id},
            returning: true
        })

        if(updatedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({error: "List not found"})
        }

        const updatedItem = updatedList[0]
        res.status(StatusCodes.OK).json(updatedItem)
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({error})
    }

}

// Suppression d'une liste
export async function deleteById(req, res) {
    const id = req.params.id
    try {
        const deletedCount = await List.destroy({where: {id}})
        if(deletedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({error: "List not found"})
        }
        res.status(StatusCodes.OK).json({message: `La liste ${id} a été supprimé avec succès`})
    } catch(error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({error})
    }
}
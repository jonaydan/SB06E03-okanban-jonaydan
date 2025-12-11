import { StatusCodes } from 'http-status-codes'

export class BaseController {
    constructor(model) {
        this.model = model
    }

    async getAll(_req, res, next) {
        try {
            const items = await this.model.findAll()
            res.status(StatusCodes.OK).json(items)
        } catch (error) {
            next(error)
        }
    }

    async getById(req, res, next) {

        const id = parseInt(req.params.id)

        try {
            const item = await this.model.findByPk(id)
            if(!item) {
                return res.status(404).json({error: "Item not found"})
            }
            res.status(StatusCodes.OK).json(item)
        } catch(error) {
            next(error)
        }
        
    }

    async create(req, res, next) {
        try {
            const item = await this.model.create(req.body)
            res.status(StatusCodes.OK).json(item)
        } catch (error) {
            next(error)
        }
    }

    async update(req, res, next) {
        const id = req.params.id

        try {
            const [ updatedCount, updatedModel ] = await this.model.update(req.body, {
                where: {id},
                returning: true
            })

            if(updatedCount === 0) {
                return res.status(StatusCodes.NOT_FOUND).json({error: "Item not found"})
            }

            const updatedItem = updatedModel[0]
            res.status(StatusCodes.OK).json(updatedItem)
        } catch (error) {
            next(error)
        }
    }
    
    async deleteById(req, res, next) {
        const id = parseInt(req.params.id)

        try {
            const deletedCount = await this.model.destroy({where: {id}})
            if(deletedCount === 0) {
                return res.status(StatusCodes.NOT_FOUND).json({error: "Item not found"})
            }
            res.status(StatusCodes.OK).json({message: `L'item' ${id} a été supprimé avec succès`})
        } catch(error) {
            next(error)
        }
    }
}
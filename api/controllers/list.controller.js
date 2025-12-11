import { List } from '../models/index.js'
import { BaseController } from './base.controller.js'

export class ListController extends BaseController {
    constructor() {
        super(List)
    }
}

const oListController = new ListController()

export const getAll = oListController.getAll.bind(oListController)
export const getById = oListController.getById.bind(oListController)
export const create = oListController.create.bind(oListController)
export const updateById = oListController.update.bind(oListController)
export const deleteById = oListController.deleteById.bind(oListController)
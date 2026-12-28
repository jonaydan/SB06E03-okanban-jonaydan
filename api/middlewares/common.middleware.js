import { StatusCodes } from "http-status-codes"

export function validateId(req, res, next) {
    const id = parseInt(req.params.id)

    if(isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' })
    }

    next()
}

export function errorHandler(err, req, res, next) {
    // Ne pas rappeler next() après avoir envoyé la réponse (double envoi / « headers already sent »).
    if (res.headersSent) {
        return next(err)
    }
    // On ne renvoie plus err.stack au client : fuite d'informations internes.
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        error: true,
        message: err.message
    })
}

export function notFoundHandler(req, res, next) {
    res.status(StatusCodes.NOT_FOUND).json({
        error: true,
        message: 'Route non trouvée'
    })
}

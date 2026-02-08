const { ZodError } = require('zod')
const AppError = require('../utils/appError')

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      params: req.params,
      query: req.query
    })
    next()
  } catch (error) {
    if (error instanceof ZodError) {
      const message = error.errors.map(err => err.message).join(', ')
      return next(new AppError(message, 400))
    }
    next(error)
  }
}

module.exports = validate

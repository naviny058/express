const { z } = require('zod')

const createProjectSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Project name to short"),
    description: z.string().optional()
  })
})

module.exports = { createProjectSchema }
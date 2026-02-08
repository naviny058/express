const { Router } = require('express')
const auth = require('../middlewares/auth.middleware')
const { createProjectSchema } = require('../validators/project.schema')
const {
  createProject,
  getProject,
  getProjectById,
  deleteProject
} = require('../controllers/project.controller')
const validate = require('../middlewares/validate.middleware')
const router = Router()

router.use(auth)
router.post('/', validate(createProjectSchema), createProject)
router.get('/', getProject)
router.get('/:id', getProjectById)
router.delete('/:id', deleteProject)

module.exports = router;
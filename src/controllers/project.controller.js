const Project = require('../models/project.model')

const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user.userId,
      members: [req.user.userId]
    })
    res.status(201).json({
      status: 'success',
      data: project
    })
  } catch (error) {
    next(error)
  }
}

const getProject = async (req, res, next) => {
  try {
    const projects = await Project.find({
      members: req.user.userId
    }).sort('-createdAt')
    res.json({
      status: 'success',
      results: projects.length,
      data: projects
    })
  } catch (error) {
    next(error)
  }
}

const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return next(new AppError('Project not found', 404))
    }
    // see this
    console.log(project.members)
    if (!project.members.includes(req.user.userId)) {
      return next(new AppError('Access Denied', 403))
    }
    res.json({
      status: 'success',
      data: project
    })
  } catch (error) {
    next(error)
  }
}

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return next(new AppError('Project not found', 404))
    }
    if (project.owner.toString() !== req.user.userId) {
      return next(new AppError('Only owner can delete project', 403))
    }
    await project.deleteOne()
    res.json({
      status: 'success',
      data: project
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createProject,
  getProject,
  getProjectById,
  deleteProject
}
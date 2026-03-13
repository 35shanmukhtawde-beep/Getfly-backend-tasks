const Project = require('../models/Project');
const User = require('../models/User');
const DPR = require('../models/DPR');

const createProject = async (req, res) => {
  try {
    const { name, description, start_date, end_date, budget, location, status } = req.body || {};

    if (!name || !start_date || !end_date) {
      return res.status(400).json({ message: 'Please provide name, start_date, and end_date' });
    }

    const project = await Project.create({
      name,
      description,
      start_date,
      end_date,
      budget,
      location,
      status: status || 'planned',
      created_by: req.user.id
    });

    res.status(201).json({
      projectId: project.id,
      message: 'Project created successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getProjects = async (req, res) => {
  try {
    const { status, limit, offset } = req.query;
    const where = {};
    if (status) where.status = status;

    const projects = await Project.findAll({
      where,
      limit: limit ? parseInt(limit) : undefined,
      offset: offset ? parseInt(offset) : undefined,
      include: [{ model: User, as: 'creator', attributes: ['id', 'name'] }]
    });

    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name'] },
        { model: DPR, include: [{ model: User, as: 'worker', attributes: ['id', 'name'] }] }
      ]
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await project.update(req.body || {});

    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await project.destroy();

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};

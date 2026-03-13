const DPR = require('../models/DPR');
const Project = require('../models/Project');
const User = require('../models/User');

const createDPR = async (req, res) => {
  try {
    const { date, work_description, weather, worker_count } = req.body || {};
    const project_id = req.params.id;

    if (!date || !work_description) {
      return res.status(400).json({ message: 'Please provide date and work_description' });
    }

    const project = await Project.findByPk(project_id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const dpr = await DPR.create({
      project_id,
      user_id: req.user.id,
      date,
      work_description,
      weather,
      worker_count: worker_count || 0
    });

    res.status(201).json({
      dprId: dpr.id,
      message: 'Daily Progress Report created successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getDPRsByProject = async (req, res) => {
  try {
    const project_id = req.params.id;
    const { date } = req.query;
    
    const where = { project_id };
    if (date) where.date = date;

    const dprList = await DPR.findAll({
      where,
      include: [{ model: User, as: 'worker', attributes: ['id', 'name'] }]
    });

    res.json(dprList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { createDPR, getDPRsByProject };

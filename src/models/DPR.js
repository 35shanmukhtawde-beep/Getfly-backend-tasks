const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Project = require('./Project');

const DPR = sequelize.define('DPR', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Project,
      key: 'id'
    }
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  work_description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  weather: {
    type: DataTypes.STRING,
    allowNull: true
  },
  worker_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'daily_reports',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

DPR.belongsTo(Project, { foreignKey: 'project_id' });
DPR.belongsTo(User, { foreignKey: 'user_id', as: 'worker' });
Project.hasMany(DPR, { foreignKey: 'project_id' });
User.hasMany(DPR, { foreignKey: 'user_id' });

module.exports = DPR;

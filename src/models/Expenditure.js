const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Expenditure = sequelize.define('Expenditure', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }
});

module.exports = ModelName;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Transfer = sequelize.define('Transfer', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }
});

module.exports = ModelName;

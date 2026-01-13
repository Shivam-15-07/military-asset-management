const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Purchase = sequelize.define('Purchase', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  item: DataTypes.STRING,
  quantity: DataTypes.INTEGER,
  cost: DataTypes.FLOAT
});

module.exports = Purchase;

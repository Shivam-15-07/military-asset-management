// const { DataTypes } = require('sequelize');
// const { sequelize } = require('../config/db');

// const User = sequelize.define('User', {
//   id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   username: { type: DataTypes.STRING, unique: true, allowNull: false },
//   password: { type: DataTypes.STRING, allowNull: false },
//   role: { type: DataTypes.STRING, defaultValue: 'USER' }
// });

// module.exports = User;


// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/db");

// const User = sequelize.define("User", {
//   id: {
//     type: DataTypes.INTEGER,
//     autoIncrement: true,
//     primaryKey: true,
//   },

//   name: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },

//   email: {
//     type: DataTypes.STRING,
//     unique: true,
//     allowNull: false,
//   },

//   password: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },

//   role: {
//     type: DataTypes.ENUM("ADMIN", "OFFICER", "CLERK"),
//     defaultValue: "CLERK",
//   },
// }, {
//   tableName: "users",
// });

// module.exports = User;

// src/models/User.js
const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

class User extends Model {}

User.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, allowNull: false, defaultValue: "USER" },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: false,
  }
);

module.exports = User;


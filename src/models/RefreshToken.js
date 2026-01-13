// src/models/RefreshToken.js
const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

class RefreshToken extends Model {}

RefreshToken.init(
  {
    token: { type: DataTypes.STRING, allowNull: false },
    expiresAt: { type: DataTypes.DATE, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    sequelize,
    modelName: "RefreshToken",
    tableName: "refresh_tokens",
    timestamps: true,
  }
);

module.exports = RefreshToken;

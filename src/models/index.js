const sequelize = require("../config/db");
const User = require("./User");
const RefreshToken = require("./RefreshToken");

// Associations
User.hasMany(RefreshToken, { foreignKey: "userId" });
RefreshToken.belongsTo(User, { foreignKey: "userId" });

module.exports = { sequelize, User, RefreshToken };

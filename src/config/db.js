// src/config/db.js
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

// const connectDB = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("Database connected");
//   } catch (error) {
//     console.error("DB connection failed:", error);
//     process.exit(1);
//   }
// };

module.exports = sequelize; // export the function

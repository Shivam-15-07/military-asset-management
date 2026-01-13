require('dotenv').config(); // ONLY here
//const express = require('express');   // ✅ missing
//const app = express();                // ✅ missing




const app = require('./src/app');
const sequelize = require('./src/config/db');

const PORT = process.env.PORT || 5001;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📖 Swagger UI at http://localhost:${PORT}/api/docs`);
    });
  } catch (err) {
    console.error('❌ Startup failed:', err);
    process.exit(1);
  }
})();

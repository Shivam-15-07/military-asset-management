const logger = require("../utils/Logger");

module.exports = (err, req, res, next) => {
  logger.error(err.message);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
};

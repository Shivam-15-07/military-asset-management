// // src/middleware/auditLogger.js
const AuditLog = require("../models/AuditLog");
const logger = require("../utils/Logger");

module.exports = (req, res, next) => {
  const startTime = Date.now();

  if (req.originalUrl.startsWith("/api/docs")) {
    return next();
  }

  res.on("finish", async () => {
    try {
      await AuditLog.create({
        userId: req.user?.id || null,
        role: req.user?.role || "GUEST",
        action: req.route?.path || req.originalUrl,
        tableName: req.baseUrl?.replace("/", "") || "unknown",
        method: req.method,
        ipAddress: req.ip,
        status: res.statusCode,
      });

      logger.info({
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        responseTime: `${Date.now() - startTime}ms`,
      });
    } catch (err) {
      logger.error("Audit log failed", err);
    }
  });

  next();
};

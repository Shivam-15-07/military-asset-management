// src/middleware/auditLogger.js
const AuditLog = require("../models/AuditLog");
const logger = require("../utils/Logger");

module.exports = async (req, res, next) => {
  const startTime = Date.now();

  // Skip Swagger docs & static files
  const skipPaths = [
    "/api/docs",
    "/api/docs/",
    "/api/docs/swagger-ui.css",
    "/api/docs/swagger-ui-init.js",
    "/api/docs/swagger-ui-standalone-preset.js",
    "/api/docs/favicon-32x32.png",
    "/api/docs/favicon-16x16.png",
  ];

  const shouldSkip = skipPaths.some((path) =>
    req.originalUrl.startsWith(path)
  );

  if (shouldSkip) return next();

  res.on("finish", async () => {
    try {
      // Only log for API endpoints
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
        userId: req.user?.id,
        role: req.user?.role || "GUEST",
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        responseTime: `${Date.now() - startTime}ms`,
      });
    } catch (error) {
      logger.error("Audit log failed", error);
    }
  });

  next();
};

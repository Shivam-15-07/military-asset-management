const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: Audit logs endpoints
 */

/**
 * @swagger
 * /logs:
 *   get:
 *     summary: Get all audit logs
 *     tags: [Logs]
 *     responses:
 *       200:
 *         description: List of logs
 */
router.get("/", (req, res) => {
  res.json({ message: "All logs" });
});

module.exports = router;

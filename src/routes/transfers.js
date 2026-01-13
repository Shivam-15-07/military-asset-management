const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Transfers
 *   description: Transfer endpoints
 */

/**
 * @swagger
 * /transfers:
 *   get:
 *     summary: Get all transfers
 *     tags: [Transfers]
 *     responses:
 *       200:
 *         description: List of transfers
 */
router.get("/", (req, res) => {
  res.json({ message: "All transfers" });
});

module.exports = router;

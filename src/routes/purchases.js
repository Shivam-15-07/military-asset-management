const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Purchases
 *   description: Purchases endpoints
 */

/**
 * @swagger
 * /purchases:
 *   get:
 *     summary: Get all purchases
 *     tags: [Purchases]
 *     responses:
 *       200:
 *         description: List of purchases
 */
router.get("/", (req, res) => {
  res.json({ message: "All purchases" });
});

/**
 * @swagger
 * /purchases:
 *   post:
 *     summary: Create a purchase
 *     tags: [Purchases]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               item:
 *                 type: string
 *               quantity:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Purchase created
 */
router.post("/", (req, res) => {
  res.status(201).json({ message: "Purchase created" });
});

module.exports = router;

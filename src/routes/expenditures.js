const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Expenditures
 *   description: Expenditure endpoints
 */

/**
 * @swagger
 * /expenditures:
 *   get:
 *     summary: Get all expenditures
 *     tags: [Expenditures]
 *     responses:
 *       200:
 *         description: List of expenditures
 */
router.get("/", (req, res) => {
  res.json({ message: "All expenditures" });
});

/**
 * @swagger
 * /expenditures:
 *   post:
 *     summary: Create a new expenditure
 *     tags: [Expenditures]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               item:
 *                 type: string
 *               amount:
 *                 type: number
 *               spentOn:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Expenditure recorded
 */
router.post("/", (req, res) => {
  res.status(201).json({ message: "Expenditure recorded" });
});

module.exports = router;

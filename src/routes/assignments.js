const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignment endpoints
 */

/**
 * @swagger
 * /assignments:
 *   get:
 *     summary: Get all assignments
 *     tags: [Assignments]
 *     responses:
 *       200:
 *         description: List of assignments
 */
router.get("/", (req, res) => {
  res.json({ message: "All assignments" });
});

/**
 * @swagger
 * /assignments:
 *   post:
 *     summary: Create a new assignment
 *     tags: [Assignments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Assignment created
 */
router.post("/", (req, res) => {
  res.status(201).json({ message: "Assignment created" });
});

module.exports = router;

const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const rbac = require("../middleware/rbac");
const AuditLog = require("../models/AuditLog");

router.get("/", auth, rbac(["ADMIN"]), async (req, res) => {
  const logs = await AuditLog.findAll({
    order: [["createdAt", "DESC"]],
  });
  res.json(logs);
});

module.exports = router;

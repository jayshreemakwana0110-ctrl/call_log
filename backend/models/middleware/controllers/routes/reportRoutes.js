
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const { getReports } = require("../controllers/reportController");

// Admin Only
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getReports
);

module.exports = router;

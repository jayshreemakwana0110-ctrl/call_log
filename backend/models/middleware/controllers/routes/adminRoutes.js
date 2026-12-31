
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getDashboard,
    getProfile,
    updateProfile
} = require("../controllers/adminController");

// Admin Dashboard
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("Admin"),
    getDashboard
);

// View Admin Profile
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("Admin"),
    getProfile
);

// Update Admin Profile
router.put(
    "/profile",
    authMiddleware,
    roleMiddleware("Admin"),
    updateProfile
);

module.exports = router;

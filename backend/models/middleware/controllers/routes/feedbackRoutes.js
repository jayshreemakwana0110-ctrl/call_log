
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    addFeedback,
    getAllFeedback,
    getMyFeedback
} = require("../controllers/feedbackController");

// Customer Routes
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Customer"),
    addFeedback
);

router.get(
    "/my",
    authMiddleware,
    roleMiddleware("Customer"),
    getMyFeedback
);

// Admin Route
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getAllFeedback
);

module.exports = router;


const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    assignCall,
    getAllAssignments,
    getAssignmentById,
    updateAssignment,
    deleteAssignment
} = require("../controllers/assignmentController");

// Admin Routes
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    assignCall
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getAllAssignments
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getAssignmentById
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateAssignment
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteAssignment
);

module.exports = router;

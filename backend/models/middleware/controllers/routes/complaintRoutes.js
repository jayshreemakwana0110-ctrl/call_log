
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    addComplaint,
    getAllComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint,
    createMyComplaint,
    getMyComplaints,
    updateMyComplaint
} = require("../controllers/complaintController");

// Customer Routes
router.post("/my", authMiddleware, roleMiddleware("Customer"), createMyComplaint);
router.get("/my", authMiddleware, roleMiddleware("Customer"), getMyComplaints);
router.put("/my/:id", authMiddleware, roleMiddleware("Customer"), updateMyComplaint);

// Admin Routes
router.post("/", authMiddleware, roleMiddleware("Admin"), addComplaint);
router.get("/", authMiddleware, roleMiddleware("Admin"), getAllComplaints);
router.get("/:id", authMiddleware, roleMiddleware("Admin"), getComplaintById);
router.put("/:id", authMiddleware, roleMiddleware("Admin"), updateComplaint);
router.delete("/:id", authMiddleware, roleMiddleware("Admin"), deleteComplaint);

module.exports = router;

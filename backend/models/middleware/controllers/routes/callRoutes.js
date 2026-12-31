
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    addCall,
    getAllCalls,
    getCallById,
    updateCall,
    deleteCall,
    createMyCall,
    getMyCalls,
    getAssignedCalls,
    updateAssignedCallStatus
} = require("../controllers/callController");

// Customer Routes
router.post("/my", authMiddleware, roleMiddleware("Customer"), createMyCall);
router.get("/my", authMiddleware, roleMiddleware("Customer"), getMyCalls);

// Technician Routes
router.get("/assigned", authMiddleware, roleMiddleware("Technician"), getAssignedCalls);
router.put("/:id/status", authMiddleware, roleMiddleware("Technician"), updateAssignedCallStatus);

// Admin Routes
router.post("/", authMiddleware, roleMiddleware("Admin"), addCall);
router.get("/", authMiddleware, roleMiddleware("Admin"), getAllCalls);
router.get("/:id", authMiddleware, roleMiddleware("Admin"), getCallById);
router.put("/:id", authMiddleware, roleMiddleware("Admin"), updateCall);
router.delete("/:id", authMiddleware, roleMiddleware("Admin"), deleteCall);

module.exports = router;

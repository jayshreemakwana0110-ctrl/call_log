
const express = require("express");

const router = express.Router();

const {
    addTechnician,
    getTechnicians,
    getTechnicianById,
    updateTechnician,
    deleteTechnician,
    getMyProfile,
    updateMyProfile
} = require("../controllers/technicianController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Technician Profile
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("Technician"),
    getMyProfile
);

router.put(
    "/profile",
    authMiddleware,
    roleMiddleware("Technician"),
    updateMyProfile
);

// Admin - Manage Technicians
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    addTechnician
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getTechnicians
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getTechnicianById
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateTechnician
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteTechnician
);

module.exports = router;


const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    addService,
    getAllServices,
    getActiveServices,
    getServiceById,
    updateService,
    deleteService
} = require("../controllers/serviceController");

// Customer and Technician: View Active Services
router.get(
    "/active",
    authMiddleware,
    roleMiddleware("Customer", "Technician"),
    getActiveServices
);

// Admin Routes
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    addService
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getAllServices
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getServiceById
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateService
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteService
);

module.exports = router;


const express = require("express");

const router = express.Router();

const {
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer,
    getMyProfile,
    updateMyProfile
} = require("../controllers/customerController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Customer Profile
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("Customer"),
    getMyProfile
);

router.put(
    "/profile",
    authMiddleware,
    roleMiddleware("Customer"),
    updateMyProfile
);

// Admin - Manage Customers
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getCustomers
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getCustomerById
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateCustomer
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteCustomer
);

module.exports = router;

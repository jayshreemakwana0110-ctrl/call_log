
const express = require("express");

const router = express.Router();

const {
    login,
    registerCustomer
} = require("../controllers/authController");

// Login
router.post("/login", login);

// Customer Register
router.post("/register", registerCustomer);

module.exports = router;

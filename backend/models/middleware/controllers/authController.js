
const Admin = require("../models/Admin");
const Technician = require("../models/Technician");
const Customer = require("../models/Customer");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= LOGIN =================

const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            });
        }

        let user;

        if (role === "Admin") {
            user = await Admin.findOne({ email: email.toLowerCase() });
        }
        else if (role === "Technician") {
            user = await Technician.findOne({ email: email.toLowerCase() });
        }
        else if (role === "Customer") {
            user = await Customer.findOne({ email: email.toLowerCase() });
        }
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.status !== "Active") {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= CUSTOMER REGISTER =================

const registerCustomer = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            address,
            city
        } = req.body;

        if (!name || !email || !password || !phone || !address || !city) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingCustomer = await Customer.findOne({
            email: email.toLowerCase()
        });

        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const customer = await Customer.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone,
            address,
            city,
            status: "Active"
        });

        res.status(201).json({
            success: true,
            message: "Customer Registered Successfully",
            customer: {
                id: customer._id,
                name: customer.name,
                email: customer.email
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    login,
    registerCustomer
};

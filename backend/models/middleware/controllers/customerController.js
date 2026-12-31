
const Customer = require("../models/Customer");

// ================= VIEW ALL CUSTOMERS =================

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().select("-password");

        res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= VIEW SINGLE CUSTOMER =================

const getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id)
            .select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= UPDATE CUSTOMER =================

const updateCustomer = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            city,
            status
        } = req.body;

        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                phone,
                address,
                city,
                status
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer Updated Successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= DELETE CUSTOMER =================

const deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= VIEW MY PROFILE =================

const getMyProfile = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id)
            .select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= UPDATE MY PROFILE =================

const updateMyProfile = async (req, res) => {
    try {
        const { name, phone, address, city } = req.body;

        const customer = await Customer.findByIdAndUpdate(
            req.user.id,
            { name, phone, address, city },
            { new: true, runValidators: true }
        ).select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer,
    getMyProfile,
    updateMyProfile
};

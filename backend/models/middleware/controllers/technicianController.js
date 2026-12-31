
const Technician = require("../models/Technician");
const bcrypt = require("bcryptjs");

// ================= ADD TECHNICIAN =================

const addTechnician = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            specialization,
            experience
        } = req.body;

        if (!name || !email || !password || !phone ||
            !specialization || experience === undefined) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existing = await Technician.findOne({
            email: email.toLowerCase()
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Technician email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const technician = await Technician.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone,
            specialization,
            experience,
            status: "Active"
        });

        res.status(201).json({
            success: true,
            message: "Technician Added Successfully",
            technician: {
                id: technician._id,
                name: technician.name,
                email: technician.email,
                phone: technician.phone,
                specialization: technician.specialization,
                experience: technician.experience,
                status: technician.status
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= VIEW ALL TECHNICIANS =================

const getTechnicians = async (req, res) => {
    try {
        const technicians = await Technician.find()
            .select("-password");

        res.status(200).json({
            success: true,
            count: technicians.length,
            technicians
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= VIEW SINGLE TECHNICIAN =================

const getTechnicianById = async (req, res) => {
    try {
        const technician = await Technician.findById(req.params.id)
            .select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            technician
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= UPDATE TECHNICIAN =================

const updateTechnician = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            specialization,
            experience,
            status
        } = req.body;

        const technician = await Technician.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                phone,
                specialization,
                experience,
                status
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Technician Updated Successfully",
            technician
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= DELETE TECHNICIAN =================

const deleteTechnician = async (req, res) => {
    try {
        const technician = await Technician.findByIdAndDelete(
            req.params.id
        );

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Technician Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ================= TECHNICIAN PROFILE =================

const getMyProfile = async (req, res) => {
    try {
        const technician = await Technician.findById(req.user.id)
            .select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            technician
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
        const { name, phone } = req.body;

        const technician = await Technician.findByIdAndUpdate(
            req.user.id,
            { name, phone },
            { new: true, runValidators: true }
        ).select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            technician
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addTechnician,
    getTechnicians,
    getTechnicianById,
    updateTechnician,
    deleteTechnician,
    getMyProfile,
    updateMyProfile
};

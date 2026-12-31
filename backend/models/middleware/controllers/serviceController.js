
const Service = require("../models/Service");

// Generate Service ID
const generateServiceId = () => {
    return "SER" + Date.now();
};

// Admin: Add Service
const addService = async (req, res) => {
    try {
        const { serviceName, description, price, duration, status } = req.body;

        const service = await Service.create({
            serviceId: generateServiceId(),
            serviceName,
            description,
            price,
            duration,
            status: status || "Active"
        });

        res.status(201).json({
            success: true,
            message: "Service Added Successfully",
            data: service
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View All Services
const getAllServices = async (req, res) => {
    try {
        const services = await Service.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: services
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// View Active Services (Customer and Technician)
const getActiveServices = async (req, res) => {
    try {
        const services = await Service.find({ status: "Active" });

        res.status(200).json({
            success: true,
            data: services
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: View Single Service
const getServiceById = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Update Service
const updateService = async (req, res) => {
    try {
        const service = await Service.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Service Updated Successfully",
            data: service
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Delete Service
const deleteService = async (req, res) => {
    try {
        const service = await Service.findByIdAndDelete(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Service Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addService,
    getAllServices,
    getActiveServices,
    getServiceById,
    updateService,
    deleteService
};

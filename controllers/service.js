const Service = require("../models/service");

exports.getServicesByVehicle = async (req, res) => {
    try {
        const service = await Service.find({ vehicle: req.query.vehicle }).populate("vehicle");
        res.json(service);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.createService = async (req, res) => {
    try {
        const existing = await Service.findOne({ email: req.body.email, vehicle: req.body.vehicle });
        if (existing) {
            return res.status(400).json({ message: "Already service for this vehicle" });
        }
        const newService = new Service(req.body);
        await newService.save();
        res.status(201).json(newService);
    } catch (err) {
        res.status(500).json(err);
    }
};

/*
    instruction: setup the controller functions to handle service records
    - getServicesByVehicle - Retrieve all service records for a specific vehicle (use `populate()` to get vehicle details)
    - createService - Create a new service record for a vehicle (ensure no duplicate service records for the same email and vehicle)
*/

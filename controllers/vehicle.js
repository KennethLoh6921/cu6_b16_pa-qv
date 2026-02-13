const Vehicle = require("../models/vehicle");

exports.getVehicles = async (req, res) => {
    try {
        const { mechanic, sortBy = "appointmentDate", sort = "asc", page = 1, limit = 10 } = req.query;

        const parsedPage = Math.max(parseInt(page) || 1, 1);
        const parsedLimit = Math.max(parseInt(limit) || 10, 1);
        const skip = (parsedPage - 1) * parsedLimit;

        const filter = {};
        if (mechanic) {
            filter.mechanic = mechanic;
        }

        let sortOption = {};
        if (["plateNumber", "appointmentDate"].includes(sortBy)) {
            sortOption[sortBy] = sort === "desc" ? -1 : 1;
        }

        const vehicles = await Vehicle.find(filter).populate("mechanic").sort(sortOption).skip(skip).limit(parsedLimit);

        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id).populate("mechanic");
        res.json(vehicle);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.AddNewVehicle = async (req, res) => {
    try {
        const newVehicle = new Vehicle(req.body);
        await newVehicle.save();
        res.status(201).json(newVehicle);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateVehicle = async (req, res) => {
    try {
        const updatedVehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body);
        res.json(updatedVehicle);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        await Vehicle.findByIdAndDelete(req.params.id);
        res.sendStatus(204);
    } catch (err) {
        res.status(500).json(err);
    }
};

/*
    Instruction: setup the vehicle controller with the following functions:
    - getVehicles - Retrieve all vehicles (use `populate()` to get mechanic details)
    - getVehicle - Retrieve a specific vehicle (use `populate()` to get mechanic details)
    - AddNewVehicle - Add a new vehicle
    - updateVehicle - Update a vehicle
    - deleteVehicle - Delete a vehicle
*/

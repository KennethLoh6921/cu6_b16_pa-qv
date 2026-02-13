const Mechanic = require("../models/mechanic");

exports.getMechanics = async (req, res) => {
    try {
        const allMechanics = await Mechanic.find({});
        res.json(allMechanics);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.getMechanic = async (req, res) => {
    try {
        const mechanic = await Mechanic.findById(req.params.id);
        res.json(mechanic);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.AddNewMechanic = async (req, res) => {
    try {
        const newMechanic = new Mechanic(req.body);
        await newMechanic.save();
        res.status(201).json(newMechanic);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateMechanic = async (req, res) => {
    try {
        const updatedMechanic = await Mechanic.findByIdAndUpdate(req.params.id, req.body);
        res.json(updatedMechanic);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

exports.deleteMechanic = async (req, res) => {
    try {
        await Mechanic.findByIdAndDelete(req.params.id);
        res.sendStatus(204);
    } catch (err) {
        res.status(500).json(err);
    }
};
/*
    instruction: setup the mechanic controller with the following functions:
    - getMechanics - Retrieve all mechanics
    - getMechanic - Retrieve a specific mechanic
    - AddNewMechanic - Add a new mechanic
    - updateMechanic - Update a mechanic
    - deleteMechanic - Delete a mechanic
*/

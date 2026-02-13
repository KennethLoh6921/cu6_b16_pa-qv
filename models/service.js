const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true,
    },
    customerName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    serviceDate: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Service", serviceSchema);

/*
    instruction: setup the service schema according to the following requirements:
    - vehicle: (ObjectId, ref: 'Vehicle', required)
    - customerName: (String, required)
    - email: (String, required)
    - phone: (String, required)
    - serviceDate: (Date, default: Date.now)
*/

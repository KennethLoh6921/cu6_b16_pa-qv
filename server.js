const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

app.use(cors());

mongoose
    .connect("mongodb://localhost:27017/vehicle-service")
    .then(() => {
        app.listen(port, () => {
            console.log(`MongoDB connected, Express connected to port ${port}`);
        });
    })
    .catch((err) => {
        console.log(err);
    });

const mechanicRoutes = require("./routes/mechanic");
const serviceRoutes = require("./routes/service");
const vehicleRoutes = require("./routes/vehicle");

app.use("/mechanics", mechanicRoutes);
app.use("/services", serviceRoutes);
app.use("/vehicles", vehicleRoutes);

// instruction: setup cors

// instruction: setup MongoDB Connection

// instruction: setup routes

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

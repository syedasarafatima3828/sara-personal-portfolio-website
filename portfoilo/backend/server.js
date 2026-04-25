const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

// Schema
const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

// Model
const Contact = mongoose.model("Contact", ContactSchema);

// Route
app.post("/contact", async (req, res) => {
    try {
        const data = new Contact(req.body);
        await data.save();
        res.send("Message saved successfully");
    } catch (err) {
        res.status(500).send("Error saving message");
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
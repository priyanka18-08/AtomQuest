const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// MongoDB CONNECT
// =====================
mongoose.connect("mongodb://127.0.0.1:27017/atomquest")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// =====================
// SCHEMA
// =====================
const goalSchema = new mongoose.Schema({
    email: String,
    role: String,
    title: String,
    target: Number,
    weightage: Number,
    status: { type: String, default: "Pending" }
});

const Goal = mongoose.model("Goal", goalSchema);

// =====================
// ROUTES
// =====================

// Save goal
app.post("/api/goals", async (req, res) => {
    const goal = new Goal(req.body);
    await goal.save();
    res.json({ message: "Goal saved successfully" });
});

// Get all goals
app.get("/api/goals", async (req, res) => {
    const goals = await Goal.find();
    res.json(goals);
});

// Update status (approve/reject)
app.put("/api/goals/:id", async (req, res) => {
    await Goal.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
});

// =====================
// START SERVER
// =====================
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
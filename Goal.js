const mongoose = require("mongoose");

const GoalSchema = new mongoose.Schema({

    title: String,

    target: Number,

    weightage: Number,

    status: String

});

module.exports = mongoose.model("Goal", GoalSchema);
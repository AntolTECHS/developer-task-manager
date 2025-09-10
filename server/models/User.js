const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: {type: String, required: true, uinque: true },
    password: { type: String, required: true },
    role: {type: String, enum: ["developer", "admin"], default: "developer"}
});

module.exports = mongoose.model("User", userSchema);
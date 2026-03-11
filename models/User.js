const mongoose = require("mongoose");
//user

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: {
        type: String,
        enum: ["agent", "manager", "admin"],
        default: "agent"
    }
});

module.exports = mongoose.model("User", userSchema);

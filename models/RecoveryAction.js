const mongoose = require("mongoose");

const recoverySchema = new mongoose.Schema({
    invoice: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Invoice"
    },
    actionType: String,
    note: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("RecoveryAction", recoverySchema);
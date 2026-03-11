const mongoose = require("mongoose");
//db

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/recouvrement");
        console.log("MongoDB connected");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

module.exports = connectDB;
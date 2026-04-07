const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ironman');
        console.log(`🛡️ IRONMAN ARMORY SECURED: MongoDB Connected at ${conn.connection.host}`);
    } catch (error) {
        console.error(`🚨 COMMAND CENTER FAILURE: MongoDB Connection Error - ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;

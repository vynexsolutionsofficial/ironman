const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ironman';
    console.log(`Testing connection to: ${mongoUri}`);
    try {
        await mongoose.connect(mongoUri);
        console.log('✅ Connection successful!');
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));
        process.exit(0);
    } catch (err) {
        console.error('❌ Connection failed:');
        console.error(err);
        process.exit(1);
    }
};

testConnection();

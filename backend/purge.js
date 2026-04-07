const mongoose = require('mongoose');
require('dotenv').config();

const clearArmory = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ironman');
        console.log('🔄 INITIALIZING ARMORY PURGE...');
        
        await mongoose.connection.db.dropCollection('products').catch(e => console.log('Products collection already empty or missing'));
        await mongoose.connection.db.dropCollection('variants').catch(e => console.log('Variants collection already empty or missing'));
        
        console.log('🧹 ARMORY CLEARED. READY FOR RE-DEPLOYMENT.');
        process.exit(0);
    } catch (error) {
        console.error('❌ PURGE FAILURE:', error);
        process.exit(1);
    }
};

clearArmory();

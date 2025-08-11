const mongoose = require('mongoose');
require('dotenv').config();

exports.connectDB = async () => {
    try {
        const connectionStatus = await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully : ', connectionStatus.connection.host);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

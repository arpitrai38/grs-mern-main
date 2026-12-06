const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

let inFlightConnect = null;
let lastError = null;
let lastAttemptAt = 0;

const sanitizeError = (msg) =>
    String(msg || 'Unknown database error').replace(/\/\/([^:]+):([^@]+)@/g, '//***:***@');

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        lastError = null;
        return true;
    }
    if (inFlightConnect) {
        return inFlightConnect;
    }

    lastAttemptAt = Date.now();
    inFlightConnect = (async () => {
        try {
            if (!process.env.MONGO_URI) {
                lastError = 'MONGO_URI environment variable is missing';
                console.error('❌ Error: MONGO_URI environment variable is missing!');
                console.error('Please configure MONGO_URI in your Render environment variables or .env file.');
                return false;
            }
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 10000
            });
            lastError = null;
            console.log('✅ MongoDB connected successfully');
            return true;
        } catch (error) {
            lastError = sanitizeError(error.message);
            console.error('❌ MongoDB Atlas Connection Error:', lastError);

            // Fallback for local development if local MongoDB service is running
            if (process.env.NODE_ENV !== 'production' && !process.env.RENDER) {
                try {
                    console.log('🔄 Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/grs_db)...');
                    await mongoose.connect('mongodb://127.0.0.1:27017/grs_db', {
                        serverSelectionTimeoutMS: 3000
                    });
                    lastError = null;
                    console.log('✅ Connected to local MongoDB fallback successfully!');
                    return true;
                } catch (localErr) {
                    // Ignore fallback error
                }
            }

            console.error('Tip: Check if your MongoDB Atlas user credentials are valid and IP whitelist allows 0.0.0.0/0');
            return false;
        } finally {
            inFlightConnect = null;
        }
    })();

    return inFlightConnect;
};

connectDB.getStatus = () => ({
    lastError,
    lastAttemptAt
});

module.exports = connectDB;
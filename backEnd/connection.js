const mongoose = require('mongoose') // Importing mongoose for MongoDB connection
const dotenv = require('dotenv') // Importing dotenv for loading environment variables

const mongoDBURL = process.env.MONGO_URI || `mongodb+srv://${process.env.DB_USERNAME || 'MISSING_USER'}:${process.env.DB_PASSWORD || 'MISSING_PASS'}@cluster0.wkdzkh5.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

if (!process.env.MONGO_URI && (!process.env.DB_USERNAME || !process.env.DB_PASSWORD)) {
        console.warn("WARNING: MongoDB credentials or MONGO_URI not found in environment variables.");
}

// Connecting to MongoDB using mongoose
const maskedURI = mongoDBURL.replace(/\/\/([^:]+):([^@]+)@/, "// $1:****@");
console.log(`Attempting to connect to MongoDB: ${maskedURI}`);

mongoose.connect(mongoDBURL)
        .then(res => {
                console.log("✅ Connected to MongoDB database");
        }).catch(err => {
                console.error("❌ MongoDB Connection Error Details:");
                if (err.code === 'ENOTFOUND' || err.message.includes('ENOTFOUND')) {
                        console.error("Error: Could not resolve MongoDB host. Please check your internet connection and verify the cluster URL in your .env file.");
                } else if (err.name === 'MongoParseError' || err.message.includes('authentication failed')) {
                        console.error("Error: Authentication failed or malformed URI. Please check your DB_USERNAME and DB_PASSWORD.");
                } else {
                        console.error(err);
                }
        });

// Keep the process alive even if connection fails initially
mongoose.connection.on('error', err => {
        console.error('MongoDB ongoing error:', err);
});


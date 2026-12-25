
const mongoose = require("mongoose");
const dns = require("dns");

// Fix Node.js DNS resolver
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    // Verify DNS configuration
    console.log("DNS Servers:", dns.getServers());

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB connected successfully!");
    console.log("Database Name:", mongoose.connection.name);

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

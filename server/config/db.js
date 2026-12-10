const dns = require("dns");
const mongoose = require("mongoose");

// Prefer IPv4 DNS resolution to prevent MongoServerSelectionError on Render/Node
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

const connectDB = async (retries = 3, delayMs = 3000) => {
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    console.error("MongoDB Connection Error: MONGO_URL environment variable is not set.");
    process.exit(1);
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(mongoUrl, {
        serverSelectionTimeoutMS: 15000,
        socketTimeoutMS: 45000,
        family: 4,
      });
      console.log("MongoDB Connected Successfully");
      return;
    } catch (error) {
      console.error(
        `MongoDB Connection Error (attempt ${attempt}/${retries}):`,
        error.message
      );

      if (attempt === retries) {
        console.error(
          "Could not connect to MongoDB. On Render, verify MONGO_URL env var and ensure MongoDB Atlas Network Access allows 0.0.0.0/0."
        );
        process.exit(1);
      }

      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB runtime error:", err.message);
});

module.exports = connectDB;

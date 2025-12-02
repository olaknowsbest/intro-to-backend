import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log("\nMongoDB connected! ✅");
    console.log("Host:", connection.connection.host);
  } catch (error) {
    console.log("MongoDB connection failed ❌", error);
    process.exit(1);
  }
};

export default connectDB;

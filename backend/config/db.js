import mongoose from "mongoose";

const connectDB = async () => {
  try {
     console.log("Connecting to:", process.env.MONGO_URI);  // 👈 Add this temporarily
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;

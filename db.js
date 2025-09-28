const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;



// const mongoose =require ("mongoose");
// async function connectDb(){
//     const connection=await mongoose.connect("mongodb+srv://joyalaugustin:PVBXFQdKnDpp4vUN@cluster0.cz1jao1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
//     console.log("Connected sucessfully");
// }
// module.exports=connectDb
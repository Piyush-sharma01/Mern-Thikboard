import mongoose from "mongoose";

const connectDb = async () => {
try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connection successfull");
        // console.log("URI:", process.env.MONGO_URI);
    } catch (error) {
    console.error("Error to connect", error);
    process.exit(1);
  }
};

export default connectDb;
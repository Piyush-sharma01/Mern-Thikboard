import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import notes from "./routes/notes.js"; // ✅ must add .js extens
import connectDb from "./config/db.js";
import rateLimtier from "./Middleware/ratelimit.js";



const app = express();
const PORT= process.env.PORT;
connectDb();
app.use(
  cors({
origin:"http://localhost:5173",
}));

app.use(express.json());
app.use(rateLimtier);

// app.use((req,res,next)=>{
//   console.log(`request method is ${req.method} and uri is ${req.url}`);
//   next();
  
// }



// )
app.use("/api/notes", notes);

app.listen(PORT, () => {
  console.log("Server started on port: ",PORT);
});
// app.get("/api/notes",  (req,res)  => {
// res.status(200).send("shree ganeshay namah")
// });

// app.post("/api/notes",  (req,res)  => {
// res.status(201).json({message:"post create successfully"})
// });

// app.put("/api/notes/:id",  (req,res)  => {
// res.status(200).json({message:"post update successfully"})
// });

// app.delete("/api/notes/:id",  (req,res)  => {
// res.status(200).json({message:"post delete successfully"})
// });

// mongodb+srv://piyushiaf5445:piyush@cluster0.mv2al0b.mongodb.net/?appName=Cluster0
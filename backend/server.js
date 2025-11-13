import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import dotenv from 'dotenv';
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
import food from "./models/foodModel.js"

//app config
dotenv.config();
const app = express();
const port = 5000

//middleware
app.use(express.json());
app.use(cors());

//db connection
connectDB();

//api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static("uploads"))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get("/api/search", async (req, res) => {
    let query = req.query.q || ""; // Ensure query is at least an empty string
  
    // Convert to string to prevent MongoDB errors
    if (typeof query !== "string") {
      query = String(query);
    }
  
    try {
      const results = await food.find({
        name: { $regex: new RegExp(query, "i") } // ✅ Use RegExp to avoid errors
      });
  
      res.json(results);
    } catch (error) {
      console.error("Search API Error:", error);
      res.status(500).json({ error: "Server error" });
    }
});

app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`)
})

//mongodb+srv://sarthakgarg6264:30092003@cluster0.2bp9g.mongodb.net/?
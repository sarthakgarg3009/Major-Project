import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sarthakgarg6264:30092003@cluster0.2bp9g.mongodb.net/food-ordering').then(()=>console.log("DB Connected"));
}
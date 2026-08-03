import express from "express";
import dontenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

dontenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success:true,
        message: "Job Application Portal api works successfully"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from "cors";
import dotenv from 'dotenv';
import connectDB from "./utils/db.js";
import userRoute from "./routes/userRoute.js";
import companyRoute from "./routes/companyRoute.js";
import jobRoute from "./routes/jobRoute.js";
import applicationRoute from "./routes/applicationRoute.js";
import path from "path";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8000;
const __dirname = path.resolve();

const corsOption = {
    origin: process.env.NODE_ENV === "production" 
        ? "https://jobportal-app-5.onrender.com" 
        : "https://jobportal-app-5.onrender.com",
    credentials: true
};

app.use(cors(corsOption));
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

app.use(express.static(path.join(__dirname, "frontend", "dist")));

app.get("/{*any}", (_, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is listening on port ${PORT}`);
    });
});
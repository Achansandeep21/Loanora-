require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./config/connectToDB.js");
const authRoutes = require("./routes/authRoutes.js");
const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    }
}));
app.use(express.json());

// Check database connection
app.get("/dbconnection", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1");

        res.status(200).json({
            message: "Database connected successfully",
            result: result
        });

    } catch (error) {
        console.log("Database connection failed:", error.message);

        res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
});
app.use("/api/auth", authRoutes);
app.use("/api/users", require("./routes/userRoutes"));
const PORT = process.env.PORT || process.env.DB_PORT || 5000;
app.listen(PORT, () => {
    console.log(`Loanora server running on port ${PORT}`);
});
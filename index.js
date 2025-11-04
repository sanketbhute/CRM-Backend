import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; 
import employeeRoutes from "./routes/employeeRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

connectDB();

app.use("/api/employees", employeeRoutes);
app.use("/api/enquiries", enquiryRoutes);

app.get("/", (req, res) => {
  res.send("✅ CRM Backend API (MongoDB) is running successfully!");
});

app.use((err, req, res, next) => {
  console.error("🔥 Error:", err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

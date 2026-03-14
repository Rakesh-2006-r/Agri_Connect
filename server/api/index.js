require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Allow requests from your deployed client URL and localhost
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://agri-connect-client.vercel.app", // ← update this after deploying client
      /\.vercel\.app$/,                          // allow any vercel preview URLs
    ],
    credentials: true,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Routes
app.use("/auth", require("../routes/authRoutes"));
app.use("/users", require("../routes/userRoutes"));
app.use("/crops", require("../routes/cropRoutes"));
app.use("/orders", require("../routes/orderRoutes"));
app.use("/payments", require("../routes/paymentRoutes"));
app.use("/logistics", require("../routes/logisticsRoutes"));
app.use("/admin", require("../routes/adminRoutes"));
app.use("/discussions", require("../routes/discussionRoutes"));
app.use("/requirements", require("../routes/requirementRoutes"));
app.use("/mandi", require("../routes/mandiRoutes"));
app.use("/equipments", require("../routes/equipmentRoutes"));

// Health check
app.get("/", (req, res) => {
  res.json({ status: "AgriConnect API is running ✅" });
});

// Connect to MongoDB once (serverless safe – reuses connection across warm invocations)
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
};

// Vercel serverless handler
module.exports = async (req, res) => {
  await connectDB();
  return app(req, res);
};

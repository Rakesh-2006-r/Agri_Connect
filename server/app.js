require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/users", require("./routes/userRoutes"));
app.use("/crops", require("./routes/cropRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
app.use("/payments", require("./routes/paymentRoutes"));
app.use("/logistics", require("./routes/logisticsRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/agriconnect";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error(err));

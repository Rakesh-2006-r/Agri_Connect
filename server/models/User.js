const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String, required: true, unique: true },
    role: {
      type: String,
      enum: [
        "FARMER",
        "CONSUMER",
        "MEESEVA_AGENT",
        "ENTERPRISE",
        "LOGISTICS",
        "ADMIN",
      ],
      required: true,
    },
    device_fingerprint: String,
    is_verified: { type: Boolean, default: false },
    reputation_score: { type: Number, default: 100 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", UserSchema);

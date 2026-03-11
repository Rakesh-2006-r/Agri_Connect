const User = require("../models/User");
const OTP = require("../models/OTP");
const jwt = require("jsonwebtoken");

exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone)
      return res.status(400).json({ msg: "Phone number is required" });

    // Generate random 4-digit OTP
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const expires_at = new Date(Date.now() + 10 * 60000); // 10 minutes

    // Store or update OTP
    await OTP.findOneAndUpdate(
      { phone },
      { otp: code, expires_at, channel: "SMS" },
      { upsert: true, new: true },
    );

    // In a real scenario, integrate SMS API here
    console.log(`[DEV ONLY] OTP for ${phone} is ${code}`);

    res.json({ msg: "OTP sent successfully", devCode: code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp, role, name } = req.body;

    // Find OTP
    const record = await OTP.findOne({ phone, otp });
    if (!record) return res.status(400).json({ msg: "Invalid OTP" });
    if (record.expires_at < new Date())
      return res.status(400).json({ msg: "OTP expired" });

    // Check if user exists
    let user = await User.findOne({ phone });

    // If new user, register them
    if (!user) {
      if (!role) {
        return res
          .status(400)
          .json({ msg: "Role is required for new registration" });
      }
      user = await User.create({ phone, role, is_verified: true, name });
    } else {
      // For development/prototyping: allow the user to switch their role if they select a new one
      let isUpdated = false;
      if (role && user.role !== role) {
        user.role = role;
        isUpdated = true;
      }
      if (name && user.name !== name) {
        user.name = name;
        isUpdated = true;
      }
      if (isUpdated) {
        await user.save();
      }
    }

    // Delete OTP record
    await OTP.deleteOne({ _id: record._id });

    // Generate JWT
    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    });

    res.json({ msg: "Login successful", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

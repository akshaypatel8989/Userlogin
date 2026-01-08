import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  otp: String,
  otpExpire: Date,
});

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);

import  connectDB  from "../../../lib/db";
import User from "../../../lib/User";
import nodemailer from "nodemailer";

export async function POST(req) {
  const { email } = await req.json();
  await connectDB();

  const user = await User.findOne({ email });
  if (!user) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpire = Date.now() + 10 * 60 * 1000;
  await user.save();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    to: email,
    subject: "Password Reset OTP",
    html: `<h2>Your OTP is: ${otp}</h2>`,
  });

  return Response.json({ message: "OTP sent to email" });
}


// import  {connectDB}  from "@/lib/db";
// import User from "@/lib/User";
// import nodemailer from "nodemailer";

// export  async function POST(req) {
//   await connectDB();

//   const { email } = await req.json();

//   const user = await User.findOne({ email });
//   if (!user) {
//     return Response.json({ success: false, message: "User not found" });
//   }

//   // Generate OTP
//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   user.resetOTP = otp;
//   user.resetOTPExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes
//   await user.save();

//   // Send Mail
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   await transporter.sendMail({
//     from: process.env.EMAIL_USER,
//     to: email,
//     subject: "Password Reset OTP",
//     text: `Your OTP is ${otp}. It expires in 10 minutes.`,
//   });

//   return Response.json({ success: true, message: "OTP sent to email" });
// }


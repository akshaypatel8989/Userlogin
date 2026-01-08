// import { connectDB } from "../../../lib/db";
// import User from "../../../models/User";
// import bcrypt from "bcryptjs";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   await connectDB();

//   const { token, password } = await req.json();

//   const user = await User.findOne({
//     resetToken: token,
//     resetTokenExpiry: { $gt: Date.now() },
//   });

//   if (!user) {
//     return NextResponse.json(
//       { message: "Token expired or invalid" },
//       { status: 400 }
//     );
//   }

//   user.password = await bcrypt.hash(password, 10);
//   user.resetToken = undefined;
//   user.resetTokenExpiry = undefined;

//   await user.save();

//   return NextResponse.json(
//     { message: "Password reset successful" },
//     { status: 200 }
//   );
// }


// import connectDB  from "@/lib/db";
// import User from "@/lib/User";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   const { email, otp, password } = await req.json();
//   await connectDB();

//   const user = await User.findOne({
//     email,
//     otp,
//     otpExpire: { $gt: Date.now() },
//   });

//   if (!user) {
//     return Response.json(
//       { message: "Invalid or expired OTP" },
//       { status: 400 }
//     );
//   }

//   user.password = await bcrypt.hash(password, 10);
//   user.otp = null;
//   user.otpExpire = null;
//   await user.save();

//   return Response.json({ message: "Password reset successful" });
// }


import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/lib/User";

export async function POST(req) {
  try {
    await connectDB();

    const { email, otp, newPassword } = await req.json();

    // 1️ Find user
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // 2️ Verify OTP
    if (
      user.otp !== otp.toString() ||
      user.otpExpire < Date.now()
    ) {
      return NextResponse.json(
        { message: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    // 3 HASH NEW PASSWORD (MOST IMPORTANT)
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 4️ UPDATE PASSWORD
    user.password = hashedPassword;

    // 5 CLEAR OTP
    user.otp = undefined;
    user.otpExpire = undefined;

    // 6 SAVE USER (THIS IS REQUIRED)
    await user.save();

    return NextResponse.json({
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}


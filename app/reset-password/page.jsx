// "use client";
// import { useSearchParams } from "next/navigation";
// import { useState } from "react";

// export default function ResetPassword() {
//   const params = useSearchParams();
//   const token = params.get("token");
//   const [password, setPassword] = useState("");

//   const submit = async () => {
//     const res = await fetch("/api/reset-password", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ token, password }),
//     });
//     const data = await res.json();
//     alert(data.message);
//   };

//   return (
//     <>
//       <input
//         type="password"
//         placeholder="New password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button onClick={submit}>Reset Password</button>
//     </>
//   );
// }

// "use client";
// import { useState } from "react";

// export default function ResetPassword() {
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");

//   const submit = async () => {
//     await fetch("/api/reset-password", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, otp, password }),
//     });

//     alert("Password reset successful");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
//       Reset Password</h2>
//     <div  className="space-y-4">
//       <input placeholder="Email"
//         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//        onChange={(e) => setEmail(e.target.value)} />
//       <input placeholder="OTP"
//         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//        onChange={(e) => setOtp(e.target.value)} />
//       <input
//         type="password"
//           className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//         placeholder="New Password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button
//        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
//        onClick={submit}>Reset Password</button>
//       </div>
//     </div>
//     </div>
  
//   );
// }




"use client";
import { useState } from "react";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        otp,
        newPassword: password, // ✅ MUST MATCH BACKEND
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Password reset successful 🎉");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Reset Password
        </h2>

        <div className="space-y-4">
          <input
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="OTP"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setOtp(e.target.value)}
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
            onClick={submit}
          >
            Reset Password
          </button>
        </div>
      </div>
    </div>
  );
}

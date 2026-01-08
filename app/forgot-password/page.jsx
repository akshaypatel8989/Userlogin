// "use client";
// import { useState } from "react";

// export default function ForgotPassword() {
//   const [email, setEmail] = useState("");

//   const submit = async () => {
//     const res = await fetch("/api/forgot-password", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email }),
//     });
//     const data = await res.json();
//     alert(data.message);
//   };

//   return (
//     <>
//         <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
//         <form className="space-y-4">
//       <input
//         placeholder="Enter email"
//           className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <button 
//       className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
//       onClick={submit}>Send Reset Link</button>
//       </form>
//       </div>
//       </div>
//     </>
//   );
// }

"use client";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = async () => {
    await fetch("/api/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    alert("OTP sent to email");
  };

  return (
    <div  >
       <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
      Forgot Password</h2>
      <form className="space-y-4">
      <input
        placeholder="Enter email"
         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button 
       className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
      onClick={submit}>Send OTP</button>
      </form>
    </div>
    </div>
    </div>
  );
}

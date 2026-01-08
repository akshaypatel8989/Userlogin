
// "use client";

// import { useState } from "react";

// export default function LoginPage() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("/api/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify(formData),
//     });

//     const data = await res.json();

//     if (res.ok) {
//       alert(
//         `Login Successful 🎉
// Name: ${data.user.firstName} ${data.user.lastName}
// Email: ${data.user.email}`
//       );
//     } else {
//       alert(data.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//           Login
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded-lg"
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             onChange={handleChange}
//             className="w-full px-4 py-2 border rounded-lg"
//             required
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-lg"
//           >
//             Login
//           </button>
//           <a href="/forgot-password">Forgot Password?</a>
  
//         </form>
//       </div>
//     </div>
//   );
// }




// "use client";

// import { signIn, signOut, useSession } from "next-auth/react";
// export default function GoogleLogin() {
//   const { data: session } = useSession();

//   if (session) {
//     return (
//       <>
//         <p>Welcome, {session.user.name}</p>
//         <button 
//          className="w-60 bg-blue-600 text-white py-2 rounded-lg"
//         onClick={() => signOut()}>Logout</button>
//       </>
//     );
//   }

//   return (
//     <button
//       className="w-60 bg-blue-600 text-white py-2 rounded-lg "
//      onClick={() => signIn("google")}>
      
//       Login with Google
//     </button>
//   );
// }



"use client";

import { useState } from "react";
import { signIn, signOut,useSession } from "next-auth/react";
import Image  from "next/image";
export default function LoginPage() {
  const { data: session } = useSession();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      alert(
        `Login Successful 🎉
Name: ${data.user.firstName} ${data.user.lastName}
Email: ${data.user.email}`
      );
    } else {
      alert(data.message);
    }
  };

  //  If user logged in with Google
  if (session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-bold">
            Welcome, {session.user.name}
          </h2>
          <p className="text-gray-600">{session.user.email}</p>
          <button 
         className="w-60 bg-blue-600 text-white py-2 rounded-lg"
        onClick={() => signOut()}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        {/* EMAIL + PASSWORD LOGIN */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Login
          </button>

          <a href="/forgot-password" className="block text-center text-sm text-blue-600">
            Forgot Password?
          </a>
        </form>

        {/* OR DIVIDER */}
        <div className="flex items-center my-4">
          <div className="flex-grow border-t"></div>
          <span className="mx-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t"></div>
        </div>

        {/* GOOGLE LOGIN */}

<button
  onClick={() => signIn("google")}
  className="w-full flex items-center justify-center gap-3
             bg-blue-600 hover:bg-green-600 text-white
             py-3 rounded-lg"
>
  <Image
    src="/download.jpeg"
    alt="Google Logo"
    width={24}
    height={24}
    className="border-0"
  />
  <span className="font-medium">Login with Google</span>
</button>

        
      </div>
    </div>
  );
}

















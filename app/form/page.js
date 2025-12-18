

"use client"
import '../globals.css'
export default function Home() {
  async function handleSubmit(e) {


    e.prevent.Defualt()

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.value
    }

    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-type": "Application/json"
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json()
    console.log(data)


  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">Register</h2>

        <form onSubmit={handleSubmit} className="space-y-4"  >
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-600" htmlFor="name">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-600" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="john@example.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-gray-600" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              name="Passeord"
              id="password"
              placeholder="********"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-gray-500">
          Already have an account? <a href="#" className="text-blue-600 hover:underline">Login</a>
        </p>
      </div>

    </div>
  );
}

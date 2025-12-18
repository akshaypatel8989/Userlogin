"use client";

// export default function Home() {
//   return (
//    <div>
//     <a href="form">User</a>
//     <Link href="/form">  Link User</Link>
//     <h2 className="text-5xl">Home Page.js</h2>
//    </div>
  
//   );
// }



import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
        Logo
        </Link>

        {/* Navigation */}
        <nav className="space-x-6 hidden md:block">
          <Link href="/form" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-600">
            About
          </Link>
          <Link href="/users" className="text-gray-700 hover:text-blue-600">
            Contact
          </Link>
          <Link href="/login" className="text-gray-700 hover:text-blue-600">
            Login
          </Link>
        </nav>

        {/* Button */}
        <Link
          href="/register"
          className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Register
        </Link>
      </div>
    </header>
  );
}


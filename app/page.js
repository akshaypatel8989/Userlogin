
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-3xl text-center bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to My App
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          This is a simple authentication system built using Next.js, MongoDB,
          and Tailwind CSS. You can register a new account or login if you
          already have one.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Register
          </Link>

          <Link
            href="/login"
            className="bg-gray-800 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-900 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}


"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  //  Protect route
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status]);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg text-center w-96">
        <h1 className="text-2xl font-bold mb-2">
          Welcome 🎉
        </h1>

        <p className="text-lg font-medium">
          {session?.user?.name}
        </p>
        <p className="text-gray-600 mb-6">
          {session?.user?.email}
        </p>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full bg-red-600 text-white py-2 rounded-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

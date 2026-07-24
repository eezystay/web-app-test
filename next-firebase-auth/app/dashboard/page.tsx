"use client";

import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="rounded-lg border p-8 shadow text-center">
        <h1 className="text-3xl font-bold mb-4">
          Dashboard
        </h1>

        <p className="mb-6">
          Welcome!
        </p>

        <button
          onClick={handleLogout}
          className="rounded bg-red-600 px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>
    </main>
  );
}
// Testing the placeholder LoginForm component so as to remove error app/login/page.tsx:1:1


// "use client";

// export default function LoginForm() {
//   return (
//     <div>
//       <h1>Login Form</h1>
//     </div>
//   );
// }









"use client";


import { useState } from "react";


import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();


  const handleLogin = async () => {
  try {
    await signInWithEmailAndPassword(auth, email, password);

    alert("Login successful!");

    router.push("/dashboard");
  } catch (error: any) {
    alert(error.message);
  }
};



   const handleSignUp = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);

    alert("Account created successfully!");

    router.push("/dashboard");
  } catch (error: any) {
    alert(error.message);
  }
}; 


  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-lg border p-8 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded border p-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded border p-3"
        />


        {/* before button functionality */}

        {/* <button
          className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700"
        >
          Login
        </button> */}


        <div className="space-y-3">
  <button
    onClick={handleLogin}
    className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700"
  >
    Login
  </button>

  <button
    onClick={handleSignUp}
    className="w-full rounded border border-blue-600 p-3 text-blue-600 hover:bg-blue-50"
  >
    Create Account
  </button>
</div>


      </div>
    </div>
  );
}
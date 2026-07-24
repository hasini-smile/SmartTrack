"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase";
import { useRouter } from "next/navigation";


export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async () => {

    if (!name) {
      alert("Please enter your name.");
      return;
    }

    if (!email) {
      alert("Please enter your email.");
      return;
    }

    if (!password) {
      alert("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);

      router.push("/dashboard");

    } catch (error: any) {

      setLoading(false);

      switch (error.code) {

        case "auth/email-already-in-use":
          alert("An account with this email already exists.");
          break;

        case "auth/invalid-email":
          alert("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          alert("Password must be at least 6 characters.");
          break;

        default:
          alert("Signup failed. Please try again.");
      }

    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-200">

      <div className="w-full max-w-md rounded-2xl border-2 border-slate-300 bg-white p-8 shadow-xl">

        <h1 className="mb-8 text-center text-4xl font-bold text-black">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
          className="mb-4 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 p-3 text-lg font-bold text-white
                    transition-all duration-150
                    hover:bg-blue-700
                    active:scale-95
                    active:shadow-inner
                    disabled:opacity-60
                    disabled:cursor-not-allowed"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

      </div>

    </main>
  );
}
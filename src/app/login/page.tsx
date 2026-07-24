"use client";

import { useState } from "react";
import { 
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "@/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    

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

      await signInWithEmailAndPassword(auth, email, password);

      router.push("/dashboard");

    } catch (error: any) {
      setLoading(false);
      switch (error.code) {
        case "auth/invalid-credential":
          alert("Incorrect email or password.");
          break;

        case "auth/invalid-email":
         alert("Please enter a valid email address.");
         break;

        default:
          alert("Login failed. Please try again.");  

      }
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent. Please check your inbox and spam folder.");
    } catch (error: any) {
      switch (error.code) {
        case "auth/user-not-found":
          alert("No account exists with this email.");
          break;

        case "auth/invalid-email":
          alert("Please enter a valid email address.");
          break;

        default:
          alert("Unable to send password reset email.");

      }
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-200">

      <div className="w-full max-w-md rounded-2xl border-2 border-slate-300 bg-white p-8 shadow-xl">

        <h1 className="mb-8 text-center text-4xl font-bold text-black">
          Login
        </h1>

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
          onClick={handleLogin}
        
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 p-3 text-lg font-bold text-white
                    transition-all duration-150
                    hover:bg-blue-700
                    active:scale-95
                    active:shadow-inner
                    disabled:opacity-60
                    disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <button
          onClick={handleForgotPassword}
          className="mt-4 w-full text-blue-600 font-semibold
             transition-all duration-150
             hover:underline hover:text-blue-700
             active:scale-95"
        >
          Forgot Password?
        </button>

      </div>

    </main>
  );
}
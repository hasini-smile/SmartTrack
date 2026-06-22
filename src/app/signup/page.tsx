"use client";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-200">

      <div className="w-full max-w-md rounded-2xl border-2 border-slate-300 bg-white p-8 shadow-xl">

        <h1 className="mb-8 text-center text-4xl font-bold text-black">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="mb-4 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-6 w-full rounded-lg border-2 border-slate-400 p-3 text-black"
        />

        <button
          className="w-full rounded-lg bg-blue-600 p-3 text-lg font-bold text-white"
        >
          Create Account
        </button>

      </div>

    </main>
  );
}
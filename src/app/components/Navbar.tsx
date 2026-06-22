import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 bg-white shadow">

      <h1 className="text-2xl font-bold text-blue-600">
        SmartTrack
      </h1>

      <div className="flex items-center gap-6">

        <Link
          href="/"
          className="font-medium text-black hover:text-blue-600"
        >
          Home
        </Link>

        <Link
          href="/dashboard"
          className="font-medium text-black hover:text-blue-600"
        >
          Dashboard
        </Link>

        <Link
          href="/baskets"
          className="font-medium text-black hover:text-blue-600"
        >
          Baskets
        </Link>

        <Link
          href="/history"
          className="font-medium text-black hover:text-blue-600"
        >
          History
        </Link>

        <Link
          href="/planner"
          className="font-medium text-black hover:text-blue-600"
        >
          Planner
        </Link>

        <Link
          href="/calendar"
          className="font-medium text-black hover:text-blue-600"
        >
          Academic Calendar
        </Link>

        <Link
          href="/login"
          className="rounded-lg border-2 border-slate-400 px-4 py-2 font-semibold text-black"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white"
        >
          Sign Up
        </Link>

      </div>

    </nav>
  );
}
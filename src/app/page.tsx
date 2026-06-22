import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="max-w-4xl text-5xl font-bold text-slate-900">
          Track Every Credit.
          <br />
          Plan Every Semester.
          <br />
          Graduate Without Surprises.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-800">
          SmartTrack helps students monitor completed credits,
          basket-wise progress, graduation requirements,
          and semester planning through a single dashboard.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/planner"
            className="rounded-xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
          >
            Get Started
          </Link>

          <Link
            href="/calendar"
            className="rounded-xl border-2 border-slate-500 px-6 py-3 font-semibold text-black transition hover:bg-slate-100"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Academic Progress Overview */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-lg">
          <h2 className="mb-8 text-center text-3xl font-bold text-black">
            Academic Progress Overview
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border-2 border-blue-200 bg-white p-6">
              <h3 className="text-xl font-bold text-slate-900">
                Completed Credits
              </h3>

              <p className="mt-2 text-4xl font-bold text-blue-600">
                92
              </p>
            </div>

            <div className="rounded-2xl border-2 border-green-200 bg-white p-6">
              <h3 className="mb-8 text-lg font-bold text-black">
                Remaining Credits
              </h3>

              <p className="mt-2 text-4xl font-bold text-green-600">
                28
              </p>
            </div>

            <div className="rounded-2xl border-2 border-purple-200 bg-white p-6">
              <h3 className="text-lg font-bold text-black">
                Graduation Progress
              </h3>

              <p className="mt-2 text-4xl font-bold text-purple-600">
                76%
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
import GPAChart from "../components/GPAChart";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="mb-8 text-4xl font-bold text-black">
        Student Dashboard
      </h1>

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            Completed Credits
          </h2>

          <p className="mt-4 text-4xl font-bold text-blue-600">
            92
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            Remaining Credits
          </h2>

          <p className="mt-4 text-4xl font-bold text-green-600">
            28
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            CGPA
          </h2>

          <p className="mt-4 text-4xl font-bold text-purple-600">
            8.7
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            Graduation Progress
          </h2>

          <p className="mt-4 text-4xl font-bold text-black">
            76%
          </p>
        </div>

      </div>

      <div className="mt-8">
        <GPAChart />
      </div>

    </main>
  );
}
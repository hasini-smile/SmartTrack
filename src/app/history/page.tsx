export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="mb-8 text-4xl font-bold text-black">
        Course History
      </h1>

      <div className="bg-white rounded-xl shadow p-10 max-w-6xl mx-auto min-h-[600px]">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-slate-200">

              <th className="border border-slate-300 p-6 text-left font-bold text-black">
                Course
              </th>

              <th className="border border-slate-300 p-6 text-left font-bold text-black">
                Semester
              </th>

              <th className="border border-slate-300 p-6 text-left font-bold text-black">
                Credits
              </th>

              <th className="border border-slate-300 p-6 text-left font-bold text-black">
                Grade
              </th>

            </tr>
          </thead>

          <tbody>

            <tr>
              <td className="border border-slate-300 p-6 text-black leading-relaxed">
                Calculus
              </td>
              <td className="border border-slate-300 p-6 text-black">
                Sem 1
              </td>
              <td className="border border-slate-300 p-6 text-black">
                4
              </td>
              <td className="border border-slate-300 p-6 text-black">
                A
              </td>
            </tr>

            <tr>
              <td className="border border-slate-300 p-6 text-black leading-relaxed">
                Physics
              </td>
              <td className="border border-slate-300 p-6 text-black">
                Sem 1
              </td>
              <td className="border border-slate-300 p-6 text-black">
                4
              </td>
              <td className="border border-slate-300 p-6 text-black">
                B+
              </td>
            </tr>

            <tr>
              <td className="border border-slate-300 p-6 text-black leading-relaxed">
                Programming
              </td>
              <td className="border border-slate-300 p-6 text-black">
                Sem 2
              </td>
              <td className="border border-slate-300 p-6 text-black">
                3
              </td>
              <td className="border border-slate-300 p-6 text-black">
                A+
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </main>
  );
}
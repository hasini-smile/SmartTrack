export default function CalendarPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-8 text-4xl font-bold text-black">
        Academic Calendar
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Semester I */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-black">
            Semester I (2026–27)
          </h2>

          <div className="space-y-5">

            <div>
              <span className="rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-blue-700">
                Registration
              </span>
              <p className="mt-2 text-slate-700">03 Aug 2026</p>
            </div>

            <div>
              <p className="font-semibold text-black">Classes Commence</p>
              <p className="text-slate-700">04 Aug 2026</p>
            </div>

            <div>
              <span className="rounded bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
                Add / Drop
              </span>
              <p className="mt-2 text-slate-700">
                04 Aug – 17 Aug 2026
              </p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination I
              </span>
              <p className="mt-2 text-slate-700">
                18 Sep – 23 Sep 2026
              </p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Mid-Semester Recess
              </p>
              <p className="text-slate-700">
                17 Oct – 25 Oct 2026
              </p>
            </div>

            <div>
              <span className="rounded bg-purple-100 px-2 py-1 text-sm font-semibold text-purple-700">
                Pre-Registration
              </span>
              <p className="mt-2 text-slate-700">
                02 Nov – 06 Nov 2026
              </p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Last Day of Classes
              </p>
              <p className="text-slate-700">19 Nov 2026</p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination II
              </span>
              <p className="mt-2 text-slate-700">
                20 Nov – 28 Nov 2026
              </p>
            </div>

            <div>
              <span className="rounded bg-orange-100 px-2 py-1 text-sm font-semibold text-orange-700">
                Grade Release
              </span>
              <p className="mt-2 text-slate-700">05 Dec 2026</p>
            </div>
          </div>
        </div>

        {/* Semester II */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-black">
            Semester II (2026–27)
          </h2>

          <div className="space-y-5">

            <div>
              <span className="rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-blue-700">
                Registration
              </span>
              <p className="mt-2 text-slate-700">02 Jan 2027</p>
            </div>

            <div>
              <p className="font-semibold text-black">Classes Commence</p>
              <p className="text-slate-700">04 Jan 2027</p>
            </div>

            <div>
              <span className="rounded bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
                Add / Drop
              </span>
              <p className="mt-2 text-slate-700">
                04 Jan – 18 Jan 2027
              </p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination I
              </span>
              <p className="mt-2 text-slate-700">
                19 Feb – 24 Feb 2027
              </p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Mid-Semester Recess
              </p>
              <p className="text-slate-700">
                20 Mar – 28 Mar 2027
              </p>
            </div>

            <div>
              <span className="rounded bg-purple-100 px-2 py-1 text-sm font-semibold text-purple-700">
                Pre-Registration
              </span>
              <p className="mt-2 text-slate-700">
                05 Apr – 09 Apr 2027
              </p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Last Day of Classes
              </p>
              <p className="text-slate-700">22 Apr 2027</p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination II
              </span>
              <p className="mt-2 text-slate-700">
                23 Apr – 30 Apr 2027
              </p>
            </div>

            <div>
              <span className="rounded bg-orange-100 px-2 py-1 text-sm font-semibold text-orange-700">
                Grade Release
              </span>
              <p className="mt-2 text-slate-700">06 May 2027</p>
            </div>
          </div>
        </div>

        {/* Summer Term */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-black">
            Summer Term (2026–27)
          </h2>

          <div className="space-y-5">

            <div>
              <span className="rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-blue-700">
                Registration
              </span>
              <p className="mt-2 text-slate-700">07 May 2027</p>
            </div>

            <div>
              <p className="font-semibold text-black">Classes Commence</p>
              <p className="text-slate-700">07 May 2027</p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination I
              </span>
              <p className="mt-2 text-slate-700">
                02 Jun – 04 Jun 2027
              </p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Convocation
              </p>
              <p className="text-slate-700">26 Jun 2027</p>
            </div>

            <div>
              <p className="font-semibold text-black">
                Last Day of Classes
              </p>
              <p className="text-slate-700">29 Jun 2027</p>
            </div>

            <div>
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-700">
                Examination II
              </span>
              <p className="mt-2 text-slate-700">
                30 Jun – 02 Jul 2027
              </p>
            </div>

            <div>
              <span className="rounded bg-orange-100 px-2 py-1 text-sm font-semibold text-orange-700">
                Grade Release
              </span>
              <p className="mt-2 text-slate-700">07 Jul 2027</p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
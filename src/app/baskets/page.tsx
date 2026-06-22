export default function BasketPage() {
  const baskets = [
    {
      name: "Core Courses",
      completed: 48,
      required: 60,
    },
    {
      name: "Electives",
      completed: 24,
      required: 30,
    },
    {
      name: "Humanities",
      completed: 12,
      required: 15,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="mb-8 text-4xl font-bold text-black">
        Basket Tracking
      </h1>

      <div className="space-y-6">

        {baskets.map((basket) => {
          const progress =
            (basket.completed / basket.required) * 100;

          return (
            <div
              key={basket.name}
              className="rounded-2xl bg-white p-6 shadow-lg"
            >
              <div className="mb-3 flex justify-between">

                <h2 className="text-2xl font-bold text-black">
                  {basket.name}
                </h2>

                <span className="font-bold text-blue-600">
                  {basket.completed}/{basket.required}
                </span>

              </div>

              <div className="h-5 rounded-full bg-slate-200">

                <div
                  className="h-5 rounded-full bg-blue-600"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p className="mt-3 text-black">
                Remaining Credits:
                {" "}
                {basket.required - basket.completed}
              </p>

            </div>
          );
        })}

      </div>

    </main>
  );
}
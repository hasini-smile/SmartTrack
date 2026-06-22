
"use client";

import { useState } from "react";

export default function PlannerPage() {
  const [courseCode, setCourseCode] = useState("");
  const [name, setName] = useState("");
  const [credits, setCredits] = useState("");
  const [type, setType] = useState("Core");
  const [courses, setCourses] = useState([]);

  const addCourse = () => {
    if (!courseCode.trim() || !name.trim() || !credits) return;

    const duplicateCourseCode = courses.some(
      (course) =>
        course.courseCode.trim().toLowerCase() ===
        courseCode.trim().toLowerCase()
    );

    if (duplicateCourseCode) {
      alert("This course code already exists.");
      return;
    }

    setCourses([
      ...courses,
      {
        courseCode,
        name,
        credits: Number(credits),
        type,
      },
    ]);

    setCourseCode("");
    setName("");
    setCredits("");
    setType("Core");
  };

  const deleteCourse = (index) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const totalCredits = courses.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  const progress = Math.min((totalCredits / 24) * 100, 100);

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* Page Title */}
      <h1 className="mb-8 text-5xl font-bold text-black">
        Semester Planner
      </h1>

      {/* Input Card */}
      <div className="max-w-6xl rounded-2xl bg-white p-8 shadow-lg">

        <div className="flex flex-wrap items-center gap-4">

          <input
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            placeholder="Course Code"
            className="w-48 rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          />

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Course Name"
            className="w-80 rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          />

          <input
            value={credits}
            onChange={(e) => setCredits(e.target.value)}
            type="number"
            placeholder="Credits"
            className="w-40 rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          >
            <option>Core</option>
            <option>Elective</option>
            <option>Lab</option>
            <option>Open Elective</option>
          </select>

          <button
            onClick={addCourse}
            className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-700"
          >
            Add Course
          </button>

        </div>

      </div>

      {/* Credit Summary */}
      <div className="mt-8 max-w-6xl rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-4 flex justify-between">

          <span className="text-lg font-bold text-black">
            Credit Load
          </span>

          <span className="text-xl font-bold text-blue-600">
            {totalCredits}/24 Credits
          </span>

        </div>

        <div className="h-6 w-full rounded-full bg-slate-200">

          <div
            className="h-6 rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />

        </div>

        {totalCredits < 18 && (
          <p className="mt-4 font-semibold text-orange-600">
            Below Recommended Load
          </p>
        )}

        {totalCredits >= 18 && totalCredits <= 24 && (
          <p className="mt-4 font-semibold text-green-600">
            Within Recommended Load
          </p>
        )}

        {totalCredits > 24 && (
          <p className="mt-4 font-semibold text-red-600">
            Credit Overload
          </p>
        )}

      </div>

      {/* Course Table */}
      <div className="mt-8 max-w-6xl overflow-hidden rounded-2xl bg-white shadow-lg">

        <table className="w-full table-fixed">

          <thead>

            <tr className="bg-slate-200">

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Course Code
              </th>

              <th className="w-2/5 border border-slate-300 p-5 text-left text-lg font-bold text-black">
                Course
              </th>

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Credits
              </th>

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Type
              </th>

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {courses.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 p-8 text-center text-lg text-slate-600"
                >
                  No courses added yet
                </td>
              </tr>
            ) : (
              courses.map((course, index) => (
                <tr
                  key={index}
                  className="hover:bg-slate-50"
                >
                  <td className="border border-slate-300 p-5 text-center text-black">
                    {course.courseCode}
                  </td>

                  <td className="border border-slate-300 p-5 text-black">
                    {course.name}
                  </td>

                  <td className="border border-slate-300 p-5 text-center text-black">
                    {course.credits}
                  </td>

                  <td className="border border-slate-300 p-5 text-center text-black">
                    {course.type}
                  </td>

                  <td className="border border-slate-300 p-5 text-center">

                    <button
                      onClick={() => deleteCourse(index)}
                      className="rounded-lg bg-red-600 px-5 py-2 font-bold text-white hover:bg-red-700"
                    >
                      DELETE
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </main>
  );
}


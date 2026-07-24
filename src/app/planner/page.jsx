"use client";

import { useState, useEffect } from "react";
import { requirements } from "@/data/requirements";

import { auth, db } from "@/firebase";
import { onAuthStateChanged } from "firebase/auth";

import {
  collection,
  addDoc,
  doc,
  getDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";

export default function PlannerPage() {
  const [courseCode, setCourseCode] = useState("");
  const [name, setName] = useState("");
  const [credits, setCredits] = useState("");
  const [type, setType] = useState("");
  const [semester, setSemester] = useState("1");
  const [courses, setCourses] = useState([]);
  const [department, setDepartment] = useState("");
  const [availableBaskets, setAvailableBaskets] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

useEffect(() => {

  const unsubscribe = onAuthStateChanged(auth, async (user) => {

    if (!user) return;

    // Load student profile from Firestore
    const docRef = doc(db, "profiles", user.uid);

    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {

      const profile = docSnap.data();

      setDepartment(profile.department);

      const departmentRequirements =
        requirements[profile.department];

      if (departmentRequirements) {

        const baskets = Object.keys(
          departmentRequirements.baskets
        );

        setAvailableBaskets(baskets);

        if (baskets.length > 0) {
          setType(baskets[0]);
        }

      }

    }

    // Load saved courses (temporary, from localStorage)
    const unsubscribeCourses = onSnapshot(
      collection(db, "profiles", user.uid, "courses"),
      (snapshot) => {

        const firestoreCourses = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCourses(firestoreCourses);
        setLoadingCourses(false);
      }
    );

  });

  

  

  return () => unsubscribe();

  }, []);


  const addCourse = async () => {

    

    if (!courseCode.trim() || !name.trim() || !credits) return;



    const duplicateCourseCode = courses.some(
      (course) =>
        course.courseCode.trim().toLowerCase() ===
        courseCode.trim().toLowerCase()
    );

    if (duplicateCourseCode) {
      alert(
        `⚠️ Duplicate Course Code\n\n` +
        `A course with the code "${courseCode}" already exists.\n\n` +
        `The course will still be added.\n` +
        `If this was added by mistake, you can remove it later using the Delete button.`
      );
    }
    

    const basketTotals = {};

    courses.forEach((course) => {
      basketTotals[course.type] =
        (basketTotals[course.type] || 0) + Number(course.credits);
    });

    const currentBasketCredits = basketTotals[type] || 0;

    const departmentRequirements = requirements[department];
      


    const requiredCredits =
      departmentRequirements?.baskets?.[type] || 0;

    const afterAdding = currentBasketCredits + Number(credits);

    if (afterAdding > requiredCredits && requiredCredits > 0) {
      alert(
        `⚠️ ${type} requirement is already satisfied.\n\n` +
        `Current: ${currentBasketCredits}/${requiredCredits}\n` +
        `After adding: ${afterAdding}/${requiredCredits}\n\n` +
        `The course will still be added.`
      );
    }

    const user = auth.currentUser;
    

    let docRef;

    if (user) {

      docRef = await addDoc(
        collection(db, "profiles", user.uid, "courses"),
        {
          courseCode,
          name,
          credits: Number(credits),
          type,
          semester: Number(semester),
        }
      );

      

    }

    

    

    setCourseCode("");
    setName("");
    setCredits("");
    setSemester("1");
    setType(availableBaskets[0] || "");
  };

  const deleteCourse = async (index) => {

    const user = auth.currentUser;

    if (!user) return;

    const course = courses[index];

    if (course.id) {
      await deleteDoc(
        doc(db, "profiles", user.uid, "courses", course.id)
      );
    }

    setCourses((prev) =>
      prev.filter((_, i) => i !== index)
    );

  };

  const totalCredits = courses.reduce(
    (sum, course) => sum + Number(course.credits),
    0
  );

  const progress = Math.min((totalCredits / 28) * 100, 100);

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-black">
          Semester Planner
        </h1>

        <p className="mt-2 text-lg text-slate-600">
          Department:
          <span className="ml-2 font-semibold text-blue-600">
            {department || "Not Selected"}
          </span>
        </p>
      </div>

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
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          >
            {[1,2,3,4,5,6,7,8].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-3 text-lg text-black"
          >
            {availableBaskets.map((basket) => (
              <option key={basket} value={basket}>
                {basket}
              </option>
            ))}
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
            {totalCredits}/28 Credits
          </span>

        </div>

        <div className="h-6 w-full rounded-full bg-slate-200">

          <div
            className="h-6 rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />

        </div>

        {totalCredits < 14 && (
          <p className="mt-4 font-semibold text-orange-600">
            Below Recommended Load
          </p>
        )}

        {totalCredits >= 14 && totalCredits <= 28 && (
          <p className="mt-4 font-semibold text-green-600">
            Within Recommended Load
          </p>
        )}

        {totalCredits > 28 && (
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
              Semester
              </th>

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Course Basket
              </th>

              <th className="w-1/5 border border-slate-300 p-5 text-center text-lg font-bold text-black">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {loadingCourses ? (

              <tr>
                <td
                  colSpan={6}
                  className="border border-slate-300 p-8 text-center text-lg text-slate-600"
                >
                  Loading courses...
                </td>
              </tr>

            ) : courses.length === 0 ? (

              <tr>
                <td
                  colSpan={6}
                  className="border border-slate-300 p-8 text-center text-lg text-slate-600"
                >
                  No courses added yet
                </td>
              </tr>

            ) : (
              courses.map((course, index) => (
                <tr key={index} className="hover:bg-slate-50">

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
                    {course.semester}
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
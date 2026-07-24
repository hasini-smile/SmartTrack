"use client";

import { useState } from "react";
import { departments } from "@/data/departments";
import { auth, db } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function ProfilePage() {
  const [department, setDepartment] = useState("");
  const [batch, setBatch] = useState("");

  const saveProfile = async () => {
    if (!department || !batch) {
      alert("Please select both Department and Batch.");
      return;
    }

    const profile = {
      department,
      batch,
    };

    const user = auth.currentUser;

    if (!user) {
      alert("Please login first.");
      return;
    }

    await setDoc(doc(db, "profiles", user.uid), profile);

    localStorage.setItem("studentProfile", JSON.stringify(profile));

    alert("Profile saved successfully!");
  };

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-8 text-4xl font-bold text-black">
        Student Profile Setup
      </h1>

      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">

        {/* Department */}

        <div className="mb-6">
          <label className="mb-2 block text-lg font-semibold text-black">
            Department
          </label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3 text-black"
          >
            <option value="">Select Department</option>

            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}

          </select>
        </div>

        {/* Batch */}

        <div className="mb-8">
          <label className="mb-2 block text-lg font-semibold text-black">
            Batch
          </label>

          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3 text-black"
          >
            <option value="">Select Batch</option>

            <option value="2022">2022</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
        </div>

        {/* Save Button */}

        <button
          onClick={saveProfile}
          className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white hover:bg-blue-700"
        >
          Save Profile
        </button>

      </div>
    </main>
  );
}
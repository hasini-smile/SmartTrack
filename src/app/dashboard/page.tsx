"use client";

import { useEffect, useState } from "react";
import { signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth, db } from "@/firebase";
import {
  doc,
  getDoc,
  collection,
  onSnapshot,
} from "firebase/firestore";

import { useRouter } from "next/navigation";
import GPAChart from "../components/GPAChart";
import { requirements } from "@/data/requirements";

export default function DashboardPage() {
  const router = useRouter();
  const [completedCredits, setCompletedCredits] = useState(0);
  const [basketCredits, setBasketCredits] = useState<Record<string, number>>({});
  const [requiredBaskets, setRequiredBaskets] = useState<Record<string, number>>({});
  const [totalRequiredCredits, setTotalRequiredCredits] = useState(160);
  
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);





  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (!user) {
        setUser(null);
        router.replace("/login");
        return;
      }

      setUser(user);
      setCheckingAuth(false);

    });

    return () => unsubscribe();

  }, [router]);

  useEffect(() => {

    

    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "profiles", user.uid, "courses"),
      async (snapshot) => {

        const profileSnap = await getDoc(
          doc(db, "profiles", user.uid)
        );

        if (profileSnap.exists()) {

          const profile = profileSnap.data();

          const departmentRequirements =
            requirements[profile.department as keyof typeof requirements];

          if (departmentRequirements) {

            setTotalRequiredCredits(
              departmentRequirements.totalCredits
            );

            setRequiredBaskets(
              departmentRequirements.baskets
            );

          }

        }

        const courses = snapshot.docs.map((doc) => doc.data());

        const totalCredits = courses.reduce(
          (sum, course) => sum + Number(course.credits),
          0
        );

        setCompletedCredits(totalCredits);

        const basketTotals: Record<string, number> = {};

        courses.forEach((course: any) => {
          basketTotals[course.type] =
            (basketTotals[course.type] || 0) +
            Number(course.credits);
        });

        setBasketCredits(basketTotals);

      }
    );

    return () => unsubscribe();

  }, [user]);

  
  const handleLogout = async () => {

    await signOut(auth);

    router.push("/login");

  };


  const remainingCredits = totalRequiredCredits - completedCredits;

  const graduationProgress =
    totalRequiredCredits === 0
      ? 0
      : Math.round((completedCredits / totalRequiredCredits) * 100);

  const completedBasketCount = Object.entries(requiredBaskets).filter(  
    ([basket, requiredCredits]) =>
    (basketCredits[basket] || 0) >= requiredCredits
  ).length;

  if (checkingAuth) {
    return null;
  }


  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <div className="mb-8 flex items-center justify-between">

      <h1 className="text-4xl font-bold text-black">
        Student Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-slate-700 px-5 py-2 font-bold text-white
             transition-all duration-150
             hover:bg-slate-800
             active:scale-95
             active:shadow-inner"
      >
        Logout
      </button>

    </div>

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            Completed Credits
          </h2>

          <p className="mt-4 text-4xl font-bold text-blue-600">
            {completedCredits}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-black">
            Remaining Credits
          </h2>

          <p className="mt-4 text-4xl font-bold text-green-600">
            {remainingCredits}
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
            {graduationProgress}%
          </p>
        </div>

      </div>

      <div className="mt-8">
        <GPAChart />
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg">

        <h2 className="mb-4 text-2xl font-bold text-black">
          Basket-wise Credits
        </h2>

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-slate-200">

              <th className="border border-slate-300 p-3 text-left text-black">
                Course Basket
              </th>

              <th className="border border-slate-300 p-3 text-center text-black">
                Completed / Min Required
              </th>

              <th className="border border-slate-300 p-3 text-center text-black">
                Status
              </th>

            </tr>
          </thead>

          <tbody>

            {Object.keys(requiredBaskets).length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="border border-slate-300 p-4 text-center text-slate-600"
                >
                  No courses added yet.
                </td>
              </tr>
            ) : (
              Object.entries(requiredBaskets).map(([basket, requiredCredits]) => {
                const completedCredits = basketCredits[basket] || 0;

                return (
                  <tr key={basket}>

                    <td className="border border-slate-300 p-3 text-black">
                      {basket}
                    
                    </td>

                    <td className="border border-slate-300 p-3 text-center text-black">
                      {completedCredits} / {requiredCredits}
                   
                    </td>

                    <td className="border border-slate-300 p-3 text-center">
                      {completedCredits >= requiredCredits ? (
                        <span className="font-semibold text-green-600">
                          Requirement Met
                        </span>
                      ) : completedCredits === 0 ? (
                        <span className="font-semibold text-slate-500">
                          Not Started
                        </span>
                      
                      ) : (
                        <span className="font-semibold text-amber-600">
                          {requiredCredits - completedCredits} Credits Remaining
                        </span>

                      )}

                    </td>

                </tr>
              );
              })
            )}

          </tbody>

        </table>

      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-2xl font-bold text-black">
          Overall Progress
        </h2>

        <div className="space-y-4">


          <div className="flex justify-between text-lg">
            <span className="text-black">
              Completed Credits
            </span>
           
            <span className="font-bold text-blue-600">
              {completedCredits} / {totalRequiredCredits}
            </span>
          </div>


          <div className="flex justify-between text-lg">
            <span className="text-black">
              Remaining Credits
            </span>

            <span className="font-bold text-orange-600">
              {remainingCredits}
            </span>
          </div>
          
          <div className="flex justify-between text-lg">
            <span className="text-black">
              Completed Baskets
            </span>

            <span className="font-bold text-green-600">
              {completedBasketCount} / {Object.keys(requiredBaskets).length}
            </span>
          </div>    

          <hr />

          <div className="text-xl font-bold">
            {completedCredits >= totalRequiredCredits ? (
              <span className="text-green-600">
                🎓 Congratulations! You have completed all graduation requirements.
              </span>
            ) : (
              <span className="font-semibold text-orange-500">
                🎯 You're only {remainingCredits} credits away from graduation.
              </span>
            )}
          </div>
          
        </div>

      </div>

    </main>
  );
}
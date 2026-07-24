import { requirements } from "@/data/requirements";

export function buildStudentContext() {
  const profile = JSON.parse(localStorage.getItem("studentProfile") || "{}");
  const courses = JSON.parse(localStorage.getItem("courses") || "[]");

  const departmentRequirements =
    requirements[profile.department] || {};

  const baskets =
    departmentRequirements.baskets || {};

  const totalCredits =
    departmentRequirements.totalCredits || 0;

  const completedCredits = courses.reduce(
    (sum, course) => sum + Number(course.credits),
    0
  );

  const basketTotals = {};

  courses.forEach((course) => {
    basketTotals[course.type] =
      (basketTotals[course.type] || 0) +
      Number(course.credits);
  });

  return {
    department: profile.department,
    semester: profile.semester,

    completedCredits,

    remainingCredits:
      totalCredits - completedCredits,

    basketTotals,

    requiredBaskets: baskets,

    plannerCourses: courses,
  };
}
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { semester: "Sem 1", gpa: 7.8 },
  { semester: "Sem 2", gpa: 8.1 },
  { semester: "Sem 3", gpa: 8.4 },
  { semester: "Sem 4", gpa: 8.7 },
];

export default function GPAChart() {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-lg font-bold text-black">
        GPA Progress
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="semester" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="gpa"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
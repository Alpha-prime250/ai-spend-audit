"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "ChatGPT",
    savings: 40,
  },
  {
    name: "Cursor",
    savings: 80,
  },
  {
    name: "Claude",
    savings: 25,
  },
];

const SavingsChart = () => {
  return (
    <div className="w-full h-[300px]">

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="savings" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
};

export default SavingsChart;
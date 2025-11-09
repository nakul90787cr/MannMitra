"use client";
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function EmotionChart() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Positivity",
        data: [3, 4, 5, 4, 6, 5, 7],
        borderColor: "#14b8a6",
        backgroundColor: "rgba(20,184,166,0.2)",
        tension: 0.4,
      },
      {
        label: "Stress",
        data: [5, 5, 4, 6, 4, 3, 2],
        borderColor: "#a78bfa",
        backgroundColor: "rgba(167,139,250,0.2)",
        tension: 0.4,
      },
    ],
  };
  const options = { responsive: true, plugins: { legend: { position: "bottom" as const } } };
  return <Line data={data} options={options} />;
}

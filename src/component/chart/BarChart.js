// BarChart.jsx
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register required elements
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const BarChart = ({ data, title }) => {
  const options = {
    maintainAspectRatio: false,
    responsive: true,
  };
  return (
    <div style={{ width: "100%", height: "400px", marginBottom: "50px" }}>
      <h3>{title}</h3>
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;

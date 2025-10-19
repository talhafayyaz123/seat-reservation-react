// PieChart.jsx
import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ data, title }) => {
  const options = {
    maintainAspectRatio: false,
    responsive: true,
  };
  return (
    <div
      style={{
        width: "100%",
        height: "400px",
        margin: "auto",
        marginTop: "40px",
        marginBottom: "40px",
      }}
    >
      <h3>{title}</h3>
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;

import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const EyeColorGraph = ({ labels, dataValues }) => {
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Number of Users',
        data: dataValues,
        backgroundColor: [
          'rgba(54, 162, 235, 0.6)',
          'rgba(139, 69, 19, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 48, 76, 0.6)'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col items-center">

      <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-center">
        User Eye Colors
      </h2>

      <div className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
        <Bar data={chartData} options={{ responsive: true }} />
      </div>

    </div>
  );
};

export default EyeColorGraph;

import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const AgeChart = ({ users }) => {



    const ageGroups = {
        '18-25': users.filter(u => u.age >= 18 && u.age <= 25).length,
        '26-35': users.filter(u => u.age > 25 && u.age <= 35).length,
        '36-50': users.filter(u => u.age > 36 && u.age <= 50).length,
        '50+': users.filter(u => u.age > 40).length,
    };

    const data = {
        labels: Object.keys(ageGroups),
        datasets: [
            {
                label: 'Number of Users',
                data: Object.values(ageGroups),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgb(98, 43, 226)',
                    'rgba(255, 206, 86, 0.6)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="w-full bg-white rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col items-center">

            <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-center">
                User Age Distribution
            </h2>

            <div className="w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] flex justify-center">
                <Pie data={data} />
            </div>

        </div>
    );
};

export default AgeChart;

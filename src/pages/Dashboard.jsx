import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import Navbar from "../components/Navbar";
import EyeColorGraph from "../components/EyeColorGraph";
import AgeChart from "../components/AgeChar";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState("active");


  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  useEffect(() => {
    if (users.length === 0) return;

    let count = 0;

    if (status === "active") {
      count = users.filter((u) => u.isActive).length;
    } else {
      count = users.filter((u) => !u.isActive).length;
    }

    const percentage = (count / users.length) * 100;
    setProgress(percentage);
  }, [users, status]);
  const total = users.length;
  const active = users.filter(u => u.isActive).length;
  const avg = total ? users.reduce((a, b) => a + b.age, 0) / total : 0;

  const eyeColorCounts = users.reduce((acc, user) => {
    acc[user.eyeColor] = (acc[user.eyeColor] || 0) + 1;
    return acc;
  }, {});

  const labels = Object.keys(eyeColorCounts);
  console.log("labels-", labels)
  const dataValues = Object.values(eyeColorCounts);
  console.log("dataValues-", dataValues)


  return (
    <div className="dashboard">
      <Navbar />

      <div className="dash-card flex flex-wrap justify-center gap-6 px-4 mt-6">

        <p className="bg-[wheat] w-full sm:w-[45%] md:w-[300px] h-[150px] sm:h-[180px] md:h-[200px] 
    rounded-[20px] text-xl sm:text-2xl md:text-[28px] 
    flex items-center justify-center 
    shadow-lg transition-all duration-300 hover:scale-105">
          Total: {total}
        </p>

        <p className="bg-[wheat] w-full sm:w-[45%] md:w-[300px] h-[150px] sm:h-[180px] md:h-[200px] 
    rounded-[20px] text-xl sm:text-2xl md:text-[28px] 
    flex items-center justify-center 
    shadow-[0_4px_8px_rgba(0,0,0,0.2),_0_6px_20px_rgba(0,0,0,0.19)]
    transition-all duration-300 hover:scale-105">
          Active: {active}
        </p>

        <p className="bg-[wheat] w-full sm:w-[45%] md:w-[300px] h-[150px] sm:h-[180px] md:h-[200px] 
    rounded-[20px] text-xl sm:text-2xl md:text-[28px] 
    flex items-center justify-center 
    shadow-[0_4px_8px_rgba(0,0,0,0.2),_0_6px_20px_rgba(0,0,0,0.19)]
    transition-all duration-300 hover:scale-105">
          Average Age: {avg.toFixed(2)}
        </p>

      </div>
      <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[50%] 
mx-auto mt-6 p-4 sm:p-6 
bg-gray-100 rounded-xl shadow">

        <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-center">
          Active / Inactive Progress
        </h3>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-4">

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value="active"
              checked={status === "active"}
              onChange={() => setStatus("active")}
              className="accent-purple-600"
            />
            Active
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value="inactive"
              checked={status === "inactive"}
              onChange={() => setStatus("inactive")}
              className="accent-purple-600"
            />
            Inactive
          </label>

        </div>

        <div className="w-full bg-gray-300 rounded-full h-[20px] sm:h-[25px] overflow-hidden">

          <div
            className="h-full bg-purple-700 rounded-full transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>

        </div>

        <p className="mt-3 text-sm sm:text-md md:text-lg font-medium text-center">
          {Math.round(progress)}% {status} users
        </p>

      </div>

      <div className="w-full px-4 sm:px-6 md:px-10 mt-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

          <AgeChart users={users} />

          <EyeColorGraph labels={labels} dataValues={dataValues} />

        </div>

      </div>

    </div>
  );
}
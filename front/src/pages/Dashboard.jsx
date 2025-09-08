import { AuthContext } from "../context/AuthContext.jsx";
import React, { useContext, useState } from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  const { token, logout } = useContext(AuthContext);
  const [color, setColor] = useState("amber");

  // Map of color classes so Tailwind can generate them
  const colorClasses = {
    amber: {
      bg: "from-amber-100 to-amber-200",
      text: "text-amber-700",
      border: "border-amber-300",
      hover: "hover:bg-amber-200 focus:bg-amber-300",
    },
    pink: {
      bg: "from-pink-100 to-pink-200",
      text: "text-pink-700",
      border: "border-pink-300",
      hover: "hover:bg-pink-200 focus:bg-pink-300",
    },
    indigo: {
      bg: "from-indigo-100 to-indigo-200",
      text: "text-indigo-700",
      border: "border-indigo-300",
      hover: "hover:bg-indigo-200 focus:bg-indigo-300",
    },
    emerald: {
      bg: "from-emerald-100 to-emerald-200 bg-red-50",
      text: "text-emerald-700",
      border: "border-emerald-300",
      hover: "hover:bg-emerald-200 focus:bg-emerald-300",
    },
  };

  const handleColorChange = (newColor) => {
    setColor(newColor);
  };

  if (!token) {
    logout();
  }

  const Logout = () => {
    logout();
  };

  return (
    <div
      className={`p-4 min-h-screen bg-gradient-to-br ${colorClasses[color].bg}`}
    >
      <h1
        className={`text-center text-4xl font-extrabold mb-6 ${colorClasses[color].text}`}
      >
        Dashboard
      </h1>

      <div
        className={`flex w-full h-[85vh] shadow-lg rounded-xl overflow-hidden border ${colorClasses[color].border}`}
      >
        {/* Sidebar */}
        <div
          className={`w-1/5 bg-gradient-to-b ${colorClasses[color].bg} flex flex-col items-center py-6 gap-6 text-lg font-semibold ${colorClasses[color].text} border-r ${colorClasses[color].border}`}
        >
          <Link
            to={"/dashboard/program"}
            onClick={() => handleColorChange("pink")}
            className={`w-4/5 text-center py-2 rounded-lg transition duration-200 shadow-sm ${colorClasses[color].hover}`}
          >
            Programs
          </Link>
          <Link
            to={"/dashboard/subject"}
            onClick={() => handleColorChange("indigo")}
            className={`w-4/5 text-center py-2 rounded-lg transition duration-200 shadow-sm ${colorClasses[color].hover}`}
          >
            Subjects
          </Link>
          <Link
            to={"/dashboard/semester"}
            onClick={() => handleColorChange("emerald")}
            className={`w-4/5 text-center py-2 rounded-lg transition duration-200 shadow-sm ${colorClasses[color].hover}`}
          >
            Semester
          </Link>
          <Link
            to={"/dashboard/student"}
            onClick={() => handleColorChange("indigo")}
            className={`w-4/5 text-center py-2 rounded-lg transition duration-200 shadow-sm ${colorClasses[color].hover}`}
          >
            Students
          </Link>

          <button
            onClick={Logout}
            className="mt-auto bg-red-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="w-4/5 bg-white p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

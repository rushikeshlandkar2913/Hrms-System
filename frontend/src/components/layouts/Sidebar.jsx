import {
  FaUsers,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaClipboardList,
  FaHome,
} from "react-icons/fa";

import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return (
    <div className="w-[260px] h-screen bg-black text-white p-6 fixed left-0 top-0">

      <h1 className="text-3xl font-bold mb-10">
        HRMS
      </h1>

      <div className="space-y-4">

        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 cursor-pointer"
        >
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/employees"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <span>👥</span>
          <span>Employees</span>
        </NavLink>

        <NavLink
          to="/attendance"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <FaCalendarCheck />
          <span>Attendance</span>
        </NavLink>

        <NavLink
          to="/leaves"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <FaClipboardList />
          <span>Leaves</span>
        </NavLink>

        {
          user?.role === "admin" && (

            <Link to="/payroll" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition">
              <FaMoneyBillWave />
              <span>Payroll</span>
            </Link>

          )
        }

      </div>

    </div>
  );
};

export default Sidebar;
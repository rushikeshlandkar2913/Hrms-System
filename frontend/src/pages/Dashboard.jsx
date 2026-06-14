import {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";



import gsap from "gsap";

import { AuthContext } from "../context/AuthContext";

import DashboardLayout from "../components/layouts/DashboardLayout";

import StatsCard from "../components/dashboard/StatsCards";

import API from "../services/api";

const Dashboard = () => {
  const { user, logout } =
    useContext(AuthContext);

  const cardsRef = useRef([]);

  // STATES
  const [employees, setEmployees] =
    useState([]);

  const [attendance, setAttendance] =
    useState([]);

  const [leaves, setLeaves] =
    useState([]);

  const [payrolls, setPayrolls] =
    useState([]);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const headers = {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      };

      const [
        empRes,
        attRes,
        leaveRes,
        payrollRes,
      ] = await Promise.all([
        API.get(
          "/employees",
          headers
        ),

        API.get(
          "/attendance",
          headers
        ),

        API.get(
          "/leaves",
          headers
        ),

        API.get(
          "/payrolls",
          headers
        ),
      ]);

      setEmployees(empRes.data);

      setAttendance(attRes.data);

      setLeaves(leaveRes.data);

      setPayrolls(payrollRes.data);

    } catch (error) {
      console.log(error);
    }
  };

  // GSAP + FETCH
  useEffect(() => {

    fetchData();

    gsap.from(
      cardsRef.current,
      {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      }
    );

  }, []);

  // STATS ARRAY
  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
    },

    {
      title: "Attendance Records",
      value: attendance.length,
    },

    {
      title: "Leave Requests",
      value: leaves.length,
    },

    {
      title: "Payroll Records",
      value: payrolls.length,
    },
  ];

  return (
    <DashboardLayout>

      <div>

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Welcome, {user?.name}
            </h1>

            <p className="text-gray-500 mt-1">
              HRMS Dashboard Overview
            </p>

          </div>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

        {/* STATS CARDS */}

        <div
          ref={(el) =>
            (cardsRef.current[0] = el)
          }
          className="bg-white p-6 rounded-2xl shadow-md hover:scale-105 transition"
        >

          {stats.map(
            (item, index) => (

              <div
                key={index}
                ref={(el) =>
                  (cardsRef.current[index] = el)
                }
              >

                <StatsCard
                  title={item.title}
                  value={item.value}
                />

              </div>

            )
          )}

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;
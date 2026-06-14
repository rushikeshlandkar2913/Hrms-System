import { useEffect, useState } from "react";

import gsap from "gsap";

import { useRef } from "react";

import DashboardLayout from "../components/layouts/DashboardLayout";

import API from "../services/api";

import toast from "react-hot-toast";

const Attendance = () => {

    const [attendance, setAttendance] =
        useState([]);

    // FETCH RECORDS
    const fetchAttendance =
        async () => {
            try {

                const token =
                    localStorage.getItem("token");

                const res =
                    await API.get(
                        "/attendance",
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                            },
                        }
                    );

                setAttendance(
                    res.data
                );

            } catch (error) {
                console.log(error);
            }
        };

    useEffect(() => {
        fetchAttendance();
    }, []);

    // CHECK IN
    const handleCheckIn =
        async () => {
            try {

                const token =
                    localStorage.getItem("token");

                await API.post(
                    "/attendance/check-in",
                    {
                        employeeId:
                            "6a02f27b0d24622e19d3ef23",
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                toast.success(
                    "Checked in successfully"
                );

                fetchAttendance();

            } catch (error) {
                toast.error(
                    error.response.data.message
                );
            }
        };

    return (
        <DashboardLayout>

            <div>

                <div className="flex justify-between items-center mb-6">

                    <h1 className="text-4xl font-bold">
                        Attendance
                    </h1>

                    <button
                        onClick={handleCheckIn}
                        className="bg-black text-white px-5 py-3 rounded-xl"
                    >
                        Check In
                    </button>

                </div>

                {/* TABLE */}

                <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="p-4 text-left">
                                    Employee
                                </th>

                                <th className="p-4 text-left">
                                    Date
                                </th>

                                <th className="p-4 text-left">
                                    Check In
                                </th>

                                <th className="p-4 text-left">
                                    Check Out
                                </th>

                                <th className="p-4 text-left">
                                    Working Hours
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {attendance.map((item) => (

                                <tr
                                    key={item._id}
                                    className="border-t"
                                >

                                    <td className="p-4">
                                        {
                                            item.employeeId?.name
                                        }
                                    </td>

                                    <td className="p-4">
                                        {item.date}
                                    </td>

                                    <td className="p-4">
                                        {item.checkIn}
                                    </td>

                                    <td className="p-4">
                                        {
                                            item.checkOut ||
                                            "-"
                                        }
                                    </td>

                                    <td className="p-4">
                                        {
                                            item.workingHours
                                        } hrs
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </DashboardLayout>
    );
};

export default Attendance;
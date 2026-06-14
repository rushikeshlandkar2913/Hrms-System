import {
    useEffect,
    useState,
} from "react";

import gsap from "gsap";

import { useRef } from "react";

import DashboardLayout from "../components/layouts/DashboardLayout";

import API from "../services/api";

import toast from "react-hot-toast";

const Leaves = () => {

    const [leaves, setLeaves] =
        useState([]);

    const [showModal, setShowModal] =
        useState(false);

    const [formData, setFormData] =
        useState({
            leaveType: "",
            startDate: "",
            endDate: "",
            reason: "",
        });

    // FETCH LEAVES
    const fetchLeaves =
        async () => {
            try {

                const token =
                    localStorage.getItem("token");

                const res =
                    await API.get(
                        "/leaves",
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                            },
                        }
                    );

                setLeaves(
                    res.data
                );

            } catch (error) {
                console.log(error);
            }
        };

    useEffect(() => {
        fetchLeaves();
    }, []);

    // HANDLE CHANGE
    const handleChange =
        (e) => {
            setFormData({
                ...formData,
                [e.target.name]:
                    e.target.value,
            });
        };

    // APPLY LEAVE
    const handleSubmit =
        async (e) => {
            e.preventDefault();

            try {

                const token =
                    localStorage.getItem("token");

                await API.post(
                    "/leaves",
                    {
                        ...formData,
                        employeeId:
                            "6a0c6cbf691c277c4f18f09b",
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                toast.success(
                    "Leave applied successfully"
                );

                fetchLeaves();

                setShowModal(false);

            } catch (error) {
                toast.error(
                    "Failed to apply leave"
                );
            }
        };

    // UPDATE STATUS
    const updateStatus =
        async (
            id,
            status
        ) => {
            try {

                const token =
                    localStorage.getItem("token");

                await API.put(
                    `/leaves/${id}`,
                    { status },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                toast.success(
                    `Leave ${status}`
                );

                fetchLeaves();

            } catch (error) {
                toast.error(
                    "Action failed"
                );
            }
        };

    return (
        <DashboardLayout>

            <div>

                {/* HEADER */}

                <div className="flex justify-between items-center mb-6">

                    <h1 className="text-4xl font-bold">
                        Leave Management
                    </h1>

                    <button
                        onClick={() =>
                            setShowModal(true)
                        }
                        className="bg-black text-white px-5 py-3 rounded-xl"
                    >
                        Apply Leave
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
                                    Type
                                </th>

                                <th className="p-4 text-left">
                                    Dates
                                </th>

                                <th className="p-4 text-left">
                                    Status
                                </th>

                                <th className="p-4 text-left">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {leaves.map(
                                (leave) => (

                                    <tr
                                        key={leave._id}
                                        className="border-t"
                                    >

                                        <td className="p-4">
                                            {
                                                leave
                                                    .employeeId
                                                    ?.name
                                            }
                                        </td>

                                        <td className="p-4">
                                            {
                                                leave.leaveType
                                            }
                                        </td>

                                        <td className="p-4">
                                            {
                                                leave.startDate
                                            }
                                            {" - "}
                                            {
                                                leave.endDate
                                            }
                                        </td>

                                        <td className="p-4">

                                            <span
                                                className={`
                          px-3 py-1 rounded-full text-sm
                          ${leave.status === "Approved"
                                                        ? "bg-green-100 text-green-700"
                                                        : leave.status === "Rejected"
                                                            ? "bg-red-100 text-red-700"
                                                            : "bg-yellow-100 text-yellow-700"
                                                    }
                        `}
                                            >
                                                {
                                                    leave.status
                                                }
                                            </span>

                                        </td>

                                        <td className="p-4">

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() =>
                                                        updateStatus(
                                                            leave._id,
                                                            "Approved"
                                                        )
                                                    }
                                                    className="bg-green-500 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Approve
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        updateStatus(
                                                            leave._id,
                                                            "Rejected"
                                                        )
                                                    }
                                                    className="bg-red-500 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Reject
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

                {/* MODAL */}

                {
                    showModal && (

                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                            <div className="bg-white p-8 rounded-2xl w-[500px]">

                                <div className="flex justify-between items-center mb-6">

                                    <h2 className="text-3xl font-bold">
                                        Apply Leave
                                    </h2>

                                    <button
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    >
                                        ✕
                                    </button>

                                </div>

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >

                                    <input
                                        type="text"
                                        name="leaveType"
                                        placeholder="Leave Type"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <input
                                        type="date"
                                        name="startDate"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <input
                                        type="date"
                                        name="endDate"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <textarea
                                        name="reason"
                                        placeholder="Reason"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <button
                                        className="w-full bg-black text-white p-3 rounded-lg"
                                    >
                                        Submit
                                    </button>

                                </form>

                            </div>

                        </div>

                    )
                }

            </div>

        </DashboardLayout>
    );
};

export default Leaves;
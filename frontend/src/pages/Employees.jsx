import { useEffect, useState } from "react";

import gsap from "gsap";

import { useRef } from "react";

import DashboardLayout from "../components/layouts/DashboardLayout";

import EmployeeModal from "../components/ui/EmployeeModal";

import API from "../services/api";

import toast from "react-hot-toast";

import Button from "../components/ui/Button";

import Loader from "../components/ui/Loader";

const Employees = () => {
    const [employees, setEmployees] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [selectedEmployee, setSelectedEmployee] =
        useState(null);

    // FETCH EMPLOYEES
    const fetchEmployees = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get(
                "/employees",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setEmployees(res.data);

        } catch (error) {
            console.log(error);

        } finally {
            setLoading(false);
        }
    };

    // DELETE EMPLOYEE
    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(
                `/employees/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // REFRESH LIST
            fetchEmployees();

            toast.success(
                "Employee deleted successfully"
            );

        } catch (error) {
            toast.error("Delete failed");
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // FILTER EMPLOYEES
    const filteredEmployees =
        employees.filter((emp) =>
            emp.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    return (
        <DashboardLayout>

            <div>

                {/* TOP BAR */}

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

                    <div>

                        <h1 className="text-4xl font-bold">
                            Employees
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage all employees here
                        </p>

                    </div>

                    <Button
                        onClick={() => {
                            setSelectedEmployee(null);
                            setShowModal(true);
                        }}
                    >
                        Add Employee
                    </Button>

                </div>

                {/* SEARCH */}

                <div className="mb-5">

                    <input
                        type="text"
                        placeholder="Search employee..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="border border-gray-300 p-3 rounded-xl w-full md:w-[350px] outline-none focus:ring-2 focus:ring-black"
                    />

                </div>

                {/* TABLE */}

                <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="p-4 text-left">
                                    Name
                                </th>

                                <th className="p-4 text-left">
                                    Department
                                </th>

                                <th className="p-4 text-left">
                                    Designation
                                </th>

                                <th className="p-4 text-left">
                                    Salary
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

                            {loading ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="p-6 text-center"
                                    >
                                        <Loader />
                                    </td>
                                </tr>

                            ) : filteredEmployees.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="p-6 text-center text-gray-500"
                                    >
                                        No employees found
                                    </td>
                                </tr>

                            ) : (

                                filteredEmployees.map((emp) => (

                                    <tr
                                        key={emp._id}
                                        className="border-t hover:bg-gray-50 transition"
                                    >

                                        <td className="p-4 font-medium">
                                            {emp.name}
                                        </td>

                                        <td className="p-4">
                                            {emp.department}
                                        </td>

                                        <td className="p-4">
                                            {emp.designation}
                                        </td>

                                        <td className="p-4">
                                            ₹{emp.salary}
                                        </td>

                                        <td className="p-4">

                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                {emp.status}
                                            </span>

                                        </td>

                                        <td className="p-4">

                                            <div className="flex gap-3">

                                                <button
                                                    onClick={() => {
                                                        setSelectedEmployee(emp);
                                                        setShowModal(true);
                                                    }}
                                                    className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded-lg"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        const confirmDelete =
                                                            window.confirm(
                                                                "Are you sure you want to delete this employee?"
                                                            );

                                                        if (confirmDelete) {
                                                            handleDelete(emp._id);
                                                        }
                                                    }}
                                                    className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                {/* MODAL */}

                {
                    showModal && (
                        <EmployeeModal
                            closeModal={() =>
                                setShowModal(false)
                            }
                            fetchEmployees={fetchEmployees}
                            employeeData={selectedEmployee}
                        />
                    )
                }

            </div>

        </DashboardLayout>
    );
};

export default Employees;
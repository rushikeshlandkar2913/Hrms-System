import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import API from "../../services/api";

const EmployeeModal = ({
    closeModal,
    fetchEmployees,
    employeeData,
}) => {

    const isEdit = !!employeeData;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
    });

    // PREFILL DATA
    useEffect(() => {
        if (employeeData) {
            setFormData({
                name: employeeData.name || "",
                email: employeeData.email || "",
                phone: employeeData.phone || "",
                department:
                    employeeData.department || "",
                designation:
                    employeeData.designation || "",
                salary: employeeData.salary || "",
            });
        }
    }, [employeeData]);

    // HANDLE CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token =
                localStorage.getItem("token");

            // EDIT
            if (isEdit) {

                await API.put(
                    `/employees/${employeeData._id}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

            } else {

                // CREATE
                await API.post(
                    "/employees",
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

            }

            fetchEmployees();

            toast.success(
                isEdit
                    ? "Employee updated successfully"
                    : "Employee added successfully"
            );

            closeModal();

        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white p-8 rounded-2xl w-[500px]">

                {/* HEADER */}

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-3xl font-bold">
                        {isEdit
                            ? "Edit Employee"
                            : "Add Employee"}
                    </h2>

                    <button
                        onClick={closeModal}
                        className="text-2xl"
                    >
                        ✕
                    </button>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="department"
                        placeholder="Department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="designation"
                        placeholder="Designation"
                        value={formData.designation}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        name="salary"
                        placeholder="Salary"
                        value={formData.salary}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        className="w-full bg-black hover:bg-gray-800 transition text-white p-3 rounded-lg"
                    >
                        {
                            isEdit
                                ? "Update Employee"
                                : "Add Employee"
                        }
                    </button>

                </form>

            </div>

        </div>
    );
};

export default EmployeeModal;
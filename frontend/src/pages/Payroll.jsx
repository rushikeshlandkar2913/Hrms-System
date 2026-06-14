import {
    useEffect,
    useState,
} from "react";



import DashboardLayout from "../components/layouts/DashboardLayout";

import API from "../services/api";

import toast from "react-hot-toast";

const Payroll = () => {

    const [payrolls, setPayrolls] =
        useState([]);

    const [employees, setEmployees] =
        useState([]);

    const [showModal, setShowModal] =
        useState(false);

    const [formData, setFormData] =
        useState({
            employeeId: "",
            basicSalary: "",
            bonus: "",
            deductions: "",
            month: "",
        });

    // FETCH PAYROLLS
    const fetchPayrolls =
        async () => {
            try {

                const token =
                    localStorage.getItem("token");

                const res =
                    await API.get(
                        "/payrolls",
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                            },
                        }
                    );

                setPayrolls(
                    res.data
                );

            } catch (error) {
                console.log(error);
            }
        };

    // FETCH EMPLOYEES
    const fetchEmployees =
        async () => {
            try {

                const token =
                    localStorage.getItem("token");

                const res =
                    await API.get(
                        "/employees",
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                            },
                        }
                    );

                setEmployees(
                    res.data
                );

            } catch (error) {
                console.log(error);
            }
        };

    useEffect(() => {
        fetchPayrolls();
        fetchEmployees();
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

    // GENERATE PAYROLL
    const handleSubmit =
        async (e) => {
            e.preventDefault();

            try {

                const token =
                    localStorage.getItem("token");

                await API.post(
                    "/payrolls",
                    formData,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                toast.success(
                    "Payroll generated"
                );

                fetchPayrolls();

                setShowModal(false);

            } catch (error) {
                toast.error(
                    "Payroll generation failed"
                );
            }
        };

    return (
        <DashboardLayout>

            <div>

                {/* HEADER */}

                <div className="flex justify-between items-center mb-6">

                    <h1 className="text-4xl font-bold">
                        Payroll Management
                    </h1>

                    <button
                        onClick={() =>
                            setShowModal(true)
                        }
                        className="bg-black text-white px-5 py-3 rounded-xl"
                    >
                        Generate Payroll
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
                                    Month
                                </th>

                                <th className="p-4 text-left">
                                    Basic Salary
                                </th>

                                <th className="p-4 text-left">
                                    Bonus
                                </th>

                                <th className="p-4 text-left">
                                    Deductions
                                </th>

                                <th className="p-4 text-left">
                                    Net Salary
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {payrolls.map(
                                (payroll) => (

                                    <tr
                                        key={payroll._id}
                                        className="border-t"
                                    >

                                        <td className="p-4">
                                            {
                                                payroll
                                                    .employeeId
                                                    ?.name
                                            }
                                        </td>

                                        <td className="p-4">
                                            {
                                                payroll.month
                                            }
                                        </td>

                                        <td className="p-4">
                                            ₹
                                            {
                                                payroll.basicSalary
                                            }
                                        </td>

                                        <td className="p-4">
                                            ₹
                                            {
                                                payroll.bonus
                                            }
                                        </td>

                                        <td className="p-4">
                                            ₹
                                            {
                                                payroll.deductions
                                            }
                                        </td>

                                        <td className="p-4 font-bold">
                                            ₹
                                            {
                                                payroll.netSalary
                                            }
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
                                        Generate Payroll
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

                                    <select
                                        name="employeeId"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >

                                        <option value="">
                                            Select Employee
                                        </option>

                                        {
                                            employees.map(
                                                (emp) => (

                                                    <option
                                                        key={emp._id}
                                                        value={emp._id}
                                                    >
                                                        {
                                                            emp.name
                                                        }
                                                    </option>

                                                )
                                            )
                                        }

                                    </select>

                                    <input
                                        type="number"
                                        name="basicSalary"
                                        placeholder="Basic Salary"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        name="bonus"
                                        placeholder="Bonus"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        name="deductions"
                                        placeholder="Deductions"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <input
                                        type="text"
                                        name="month"
                                        placeholder="Month"
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />

                                    <button
                                        className="w-full bg-black text-white p-3 rounded-lg"
                                    >
                                        Generate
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

export default Payroll;
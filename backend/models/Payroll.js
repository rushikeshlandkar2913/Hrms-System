const mongoose = require("mongoose");

const payrollSchema =
  new mongoose.Schema(
    {
      employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
      },

      basicSalary: {
        type: Number,
        required: true,
      },

      bonus: {
        type: Number,
        default: 0,
      },

      deductions: {
        type: Number,
        default: 0,
      },

      netSalary: {
        type: Number,
        required: true,
      },

      month: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Payroll",
  payrollSchema
);
const Payroll = require(
  "../models/Payroll"
);


// GENERATE PAYROLL
const createPayroll =
  async (req, res) => {
    try {

      const {
        employeeId,
        basicSalary,
        bonus,
        deductions,
        month,
      } = req.body;

      // NET SALARY
      const netSalary =
        Number(basicSalary) +
        Number(bonus) -
        Number(deductions);

      const payroll =
        await Payroll.create({
          employeeId,
          basicSalary,
          bonus,
          deductions,
          netSalary,
          month,
        });

      res.status(201).json(
        payroll
      );

    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };


// GET PAYROLLS
const getPayrolls =
  async (req, res) => {
    try {

      const payrolls =
        await Payroll.find()
          .populate(
            "employeeId"
          );

      res.status(200).json(
        payrolls
      );

    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

module.exports = {
  createPayroll,
  getPayrolls,
};
const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  createPayroll,
  getPayrolls,
} = require(
  "../controllers/payrollController"
);


// CREATE PAYROLL
router.post(
  "/",
  protect,
  createPayroll
);


// GET PAYROLLS
router.get(
  "/",
  protect,
  getPayrolls
);

module.exports = router;
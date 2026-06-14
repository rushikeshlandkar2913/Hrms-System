const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");


// CREATE
router.post(
  "/",
  protect,
  createEmployee
);


// GET
router.get(
  "/",
  protect,
  getEmployees
);


// UPDATE
router.put(
  "/:id",
  protect,
  updateEmployee
);


// DELETE
router.delete(
  "/:id",
  protect,
  deleteEmployee
);

module.exports = router;
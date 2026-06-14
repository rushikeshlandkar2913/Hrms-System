const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  checkIn,
  checkOut,
  getAttendance,
} = require(
  "../controllers/attendanceController"
);


// CHECK IN
router.post(
  "/check-in",
  protect,
  checkIn
);


// CHECK OUT
router.post(
  "/check-out",
  protect,
  checkOut
);


// GET RECORDS
router.get(
  "/",
  protect,
  getAttendance
);

module.exports = router;
const Attendance = require(
  "../models/Attendance"
);


// CHECK IN
const checkIn = async (req, res) => {
  try {
    const { employeeId } = req.body;

    const today =
      new Date().toISOString().split("T")[0];

    // Prevent double check-in
    const existingAttendance =
      await Attendance.findOne({
        employeeId,
        date: today,
      });

    if (existingAttendance) {
      return res.status(400).json({
        message:
          "Already checked in today",
      });
    }

    const attendance =
      await Attendance.create({
        employeeId,
        date: today,
        checkIn:
          new Date().toLocaleTimeString(),
      });

    res.status(201).json(attendance);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// CHECK OUT
const checkOut = async (req, res) => {
  try {
    const { employeeId } = req.body;

    const today =
      new Date().toISOString().split("T")[0];

    const attendance =
      await Attendance.findOne({
        employeeId,
        date: today,
      });

    if (!attendance) {
      return res.status(404).json({
        message:
          "No check-in found",
      });
    }

    // Current time
    const currentTime =
      new Date();

    // Check-in time
    const checkInTime =
      new Date(
        `${today} ${attendance.checkIn}`
      );

    // Calculate hours
    const diffMs =
      currentTime - checkInTime;

    const hours =
      (diffMs / (1000 * 60 * 60))
        .toFixed(2);

    attendance.checkOut =
      currentTime.toLocaleTimeString();

    attendance.workingHours =
      hours;

    await attendance.save();

    res.status(200).json(attendance);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ATTENDANCE
const getAttendance =
  async (req, res) => {
    try {
      const attendance =
        await Attendance.find()
          .populate("employeeId");

      res.status(200).json(
        attendance
      );

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

module.exports = {
  checkIn,
  checkOut,
  getAttendance,
};
const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  applyLeave,
  getLeaves,
  updateLeaveStatus,
} = require(
  "../controllers/leaveController"
);


// APPLY LEAVE
router.post(
  "/",
  protect,
  applyLeave
);


// GET LEAVES
router.get(
  "/",
  protect,
  getLeaves
);


// UPDATE STATUS
router.put(
  "/:id",
  protect,
  updateLeaveStatus
);

module.exports = router;
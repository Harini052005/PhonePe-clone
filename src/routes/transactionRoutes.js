const express = require("express");
const router = express.Router();
const protect = require("../middleware/protect");

router.post("/send", protect, require("../controllers/transactionController").sendMoney);
router.get("/history", protect, require("../controllers/transactionController").getTransactionHistory);

module.exports = router;
const express = require("express");
const router = express.Router();

const { registerUser} = require('../controllers/authController');
module.exports = router;
router.post("/register", registerUser);

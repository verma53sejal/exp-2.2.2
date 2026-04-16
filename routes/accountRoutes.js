const express = require("express");
const { getAccountDetails } = require("../controllers/accountController");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/account", auth, getAccountDetails);

module.exports = router;

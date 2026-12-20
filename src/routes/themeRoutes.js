const express = require("express");
const router = express.Router();
const { setTheme } = require("../controllers/themeController");

router.post("/", setTheme);

module.exports = router;
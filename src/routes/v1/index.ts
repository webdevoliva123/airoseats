const express = require("express")
const router = express.Router();

router.use(require("./auth/auth.route"))

module.exports = router
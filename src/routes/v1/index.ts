const express = require("express")
const router = express.Router();

router.use("/airplane",require("./airplane/airplane.route"))
router.use("/city",require("./city/city.route"))
router.use(require("./auth/auth.route"))

module.exports = router
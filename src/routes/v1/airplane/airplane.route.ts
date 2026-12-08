const express = require('express');
const router = express.Router();

const {airplane} = require("../../../manager")
const {validateBody} = require("../../../middlewares/index")


router.get('/list', airplane.controller.listAirplane);
router.post('/create', validateBody(airplane.schema.createAirplaneSchema), airplane.controller.createAirplane);
router.patch("/modify/:model_number",validateBody(airplane.schema.updateAirplaneSchema), airplane.controller.updateAirplane);
router.delete("/delete/:model_number",validateBody(airplane.schema.deleteAirplaneSchema), airplane.controller.deleteAirplane)
 

module.exports = router;
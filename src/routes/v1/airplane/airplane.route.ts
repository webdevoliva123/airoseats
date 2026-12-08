const express = require('express');
const router = express.Router();

const {airplane} = require("../../../manager")
const {validateBody} = require("../../../middlewares/index")


// /api/v1/airplane/:air_id GET
router.get('/:air_id',validateBody(airplane.schema.deleteAirplaneSchema),airplane.controller.deleteAirplane);

// /api/v1/airplane/list?count=-1 GET
router.get('/list', airplane.controller.listAirplane);

// /api/v1/airplane/create POST
router.post('/create', validateBody(airplane.schema.createAirplaneSchema), airplane.controller.createAirplane);

// /api/v1/airplane/modify/:air_id PATCH
router.patch("/modify/:air_id",validateBody(airplane.schema.updateAirplaneSchema), airplane.controller.updateAirplane);

// /api/v1/airplane/delete/:air_id DELETE
router.delete("/delete/:air_id",validateBody(airplane.schema.deleteAirplaneSchema), airplane.controller.deleteAirplane)
 

module.exports = router;
const express = require('express');
const router = express.Router();

const {airplane} = require("../../../manager")
const {validateRequest} = require("../../../middlewares/index")


// /api/v1/airplane/:air_id GET
router.get('/:air_id',validateRequest(airplane.schema.deleteAirplaneSchema),airplane.controller.detailsAirplane);

// /api/v1/airplane/list?count=-1 GET
router.get('/list', airplane.controller.listAirplane);

// /api/v1/airplane/create POST
router.post('/create', validateRequest(airplane.schema.createAirplaneSchema), airplane.controller.createAirplane);

// /api/v1/airplane/modify/:air_id PATCH
router.patch("/modify/:air_id",validateRequest(airplane.schema.updateAirplaneSchema), airplane.controller.updateAirplane);

// /api/v1/airplane/delete/:air_id DELETE
router.delete("/delete/:air_id",validateRequest(airplane.schema.deleteAirplaneSchema), airplane.controller.deleteAirplane)
 

module.exports = router;
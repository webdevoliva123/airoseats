const express = require('express');
const router = express.Router();
const {city} = require("../../../manager")
const {validateRequest} = require("../../../middlewares/index")


// /api/v1/city/list?count=-1 GET
router.get('/list', city.controller.listingCities);

// /api/v1/city/:cty_id GET
router.get('/:cty_id',validateRequest(city.schema.detailsCitiesSchema),city.controller.detailsCities);

// /api/v1/city/create POST
router.post('/create', validateRequest(city.schema.createCitiesSchema), city.controller.createCities);

// /api/v1/city/modify/:cty_id PATCH
router.patch("/modify/:cty_id",validateRequest(city.schema.updateCitiesSchema), city.controller.modifyCities);

// /api/v1/city/delete/:cty_id DELETE
router.delete("/delete/:cty_id",validateRequest(city.schema.deleteCitiesSchema), city.controller.deleteCities)
 

module.exports = router;
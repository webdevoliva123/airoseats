import { Request, Response } from "express";
const express = require('express');
const router = express.Router();

const {auth} = require("../../../manager")

router.get('/auth', auth.controller.authMe)
 

module.exports = router;
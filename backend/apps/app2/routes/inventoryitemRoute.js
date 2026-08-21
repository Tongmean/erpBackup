const express = require('express');
const Controller = require('../controller/inventoryitemController');

const router = express.Router();

router.get('/inventoryitem', Controller.inventoryitemController);



module.exports = router;
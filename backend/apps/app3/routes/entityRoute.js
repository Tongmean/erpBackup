const express = require('express');
const Controller = require('../controller/entityController');

const router = express.Router();

router.get('/', Controller.entityController);



module.exports = router;
const express = require('express');
const Controller = require('../controller/matController');

const router = express.Router();

router.get('/', Controller.matController);



module.exports = router;
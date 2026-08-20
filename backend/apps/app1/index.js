const express = require('express');
const router = express.Router();
const matRoute = require('./routes/matRoute')

router.use('/mat', matRoute);



module.exports = router;
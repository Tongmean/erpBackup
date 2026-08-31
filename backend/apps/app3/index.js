const express = require('express');
const router = express.Router();
const entityRoute = require('./routes/entityRoute')

router.use('/entity', entityRoute);



module.exports = router;
const express = require('express');
const router = express.Router();
const Route = require('./routes/inventoryitemRoute')

router.use('/inventory', Route);



module.exports = router;
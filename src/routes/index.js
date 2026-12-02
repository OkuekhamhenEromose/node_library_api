// const express = require('express');
// const health = require('./health.routes');
// const resources = require('./resource.routes');
// const loans = require('./loan.routes');

// const router = express.Router();

// router.use(health);
// router.use('/resources', resources);
// router.use(loans); // declares its own absolute paths: /resources/:id/loans and /loans/...

// module.exports = router;

// // Excellent


























const express = require('express')
const health = require('./health.routes')
const resource = require('../routes/resource.routes')

const router = express.Router()

router.use(health)
router.use('/resources', resource)

module.exports = router

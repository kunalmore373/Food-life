const express = require('express');
const { foodPartnerAuth } = require('../middleware/auth.middleware');

const router = express.Router();

/* /api/food-partner/:id */
router.get("/:id" , auth)


module.exports = router;
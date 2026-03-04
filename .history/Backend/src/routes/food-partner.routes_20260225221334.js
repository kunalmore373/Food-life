const express = require('express');
const { foodPartnerAuth } = require('../middleware/auth.middleware');
const 

const router = express.Router();

/* /api/food-partner/:id */
router.get("/:id" , foodPartnerAuth , )


module.exports = router;
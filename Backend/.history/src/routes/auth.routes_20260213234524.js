const express = require('express'); 

const router = express.Router(); 
const authController = require ( '../controllers/auth.controller.js' ) ;

router.post('/user/register' , authController.registerUser);
router.post


module.exports = router;

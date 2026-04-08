const express = require('express'); 
const router = express.Router(); 
const authController = require ( '../controllers/auth.controller.js' ) ;

//user auth api 
router.post('/user/register' , authController.registerUser);
router.post('/user/login' , authController.loginUser) ;
router.get('/user/logout' , authController.logoutUser ) ;
router.get('/user/me', require('../middleware/auth.middleware').foodUserAuth, authController.getUser);

//foodPartner auth api
router.post('/foodpartner/register' , authController.registerFoodPartner) ;
router.post('/foodpartner/login' , authController.loginFoodPartner) ;
router.get('/foodpartner/logout' , authController.logoutFoodPartner ) ;
router.get('/foodpartner/me', require('../middleware/auth.middleware').foodPartnerAuth, authController.getFoodPartner);

module.exports = router;
 
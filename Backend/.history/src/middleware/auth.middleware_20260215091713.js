const foodPartnerModel = require('../models/foodpartner.model');
const jwt = require('jsonwebtoken');

async function foodPartnerAuth ( req , res , next ) {
    const token = req.cookies.token ;

    if ( !token) {
        
    }
}

const foodPartnerModel = require('../models/foodpartner.model');
const jwt = require('jsonwebtoken');

async function foodPartnerAuth ( req , res , next ) {
    const token = req.cookies.token ;

    if ( !token) {
        return res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }

    try{
        const decoded = 
    }
    catch ( error ) {
        res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }
}

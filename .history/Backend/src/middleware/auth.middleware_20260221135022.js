const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require ( '../models/user.model') ;
const jwt = require('jsonwebtoken');

async function foodPartnerAuth ( req , res , next ) {
    const token = req.cookies.token ;

    if ( !token) {
        return res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }

    try{
        const decoded = jwt.verify ( token , "m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;

        const foodPartner = await foodPartnerModel.findById ( decoded.id ) ;

        if ( !foodPartner ){
            return res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
        }
        else{
            req.foodPartner = foodPartner ;
            next ( ) ;
        }
    }
    catch ( error ) {
        res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }
}

async function foodUserAuth ( req , res , next ) {
    // Try to get token from cookies first, then from Authorization header
    let token = req.cookies.token;
    
    if (!token && req.headers.authorization) {
        // Extract token from "Bearer <token>" format
        const authHeader = req.headers.authorization;
        if (authHeader.startsWith('Bearer ')) {
            token = authHeader.slice(7);
        }
    }

    if ( !token) {
        return res.status ( 401 ).json ( { message : "Please verify first" } ) ;
    }

    try{
        const decoded = jwt.verify (token , "m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;
        const user = await userModel.findById ( decoded._id) ;
        
        if ( !user ){
            return res.status ( 401 ).json ({ message : "Unauthiorized" }) ;
        }
        else {
            req.user = user ;
            next() ;
        }
    }
    catch(err){
        console.error('Auth error:', err);
        res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }
}

module.exports = {
    foodPartnerAuth,
    foodUserAuth
}

const userModel = require ( '../models/user.model.js' ) ;
const bcrypt = require ( 'bcrypt' ) ;

async function registerUSer ( req , res ) {
    const { username , password , email } = req.body ;

    const hashedPassword = await bcrypt.hash ( )

    const user = userModel.findOne ( { email } ) ; 
    if ( user ) {
        return res.status ( 400 ).json ( { message : "Something went wrong" } ) ;
    }

    userModel.create ({
        username , 
        email, 
        password 
    })
}
const userModel = require ( '../models/user.model.js' ) ;
const foodPartnerModel = require ( '../models/foodpartner.model.js' ) ;
const bcrypt = require ( 'bcrypt' ) ;
const jwt = require ( 'jsonwebtoken' ) ;


async function registerUser ( req , res ) {
    try {
        const { username , password , email } = req.body ;

        const hashedPassword = await bcrypt.hash ( password , 10 ) ; 

        const user = await userModel.findOne ( { email } ) ; 
        if ( user ) {
            return res.status ( 400 ).json ( { message : "User already exists" } ) ;
        }

        const newUser = await userModel.create ({
            username , 
            email, 
            password : hashedPassword 
        })

        
        const token = jwt.sign ( { id : newUser._id} , "m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;
        res.cookie ("token" , token ) ;
        res.status ( 201 ).json ( { message : "User registered successfully" , 
            user :{
                id : newUser._id ,
                email : newUser.email ,
                username : newUser.username 
            }
        } ) ;
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function loginUser ( req , res ) {
    try {
        const { email , password } = req.body ;
        const user = await userModel.findOne ({ email }) ;

        if ( !user ) {
            return res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
        }

        const isPasswordValid = await bcrypt.compare ( password , user.password ) ;
        if ( !isPasswordValid ) {
            return res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
        }

        const token = jwt.sign ( { id : user._id } ,"m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;
        res.cookie ( "token" , token ) ;
        res.status ( 200 ).json ({
            message : "User logged in successfully" ,
            user : {
                id : user._id ,
                email : user.email ,
                username : user.username 
            }
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function logoutUser ( req , res ) {
    res.clearCookie ( "token" ) ;
    res.status ( 200 ).json ( { message : "User logged out successfully" } ) ;
}

async function registerFoodPartner ( req , res ) {
    const { name , businessName , phone , address , email , password } = req.body ;
    const hashedPassword = await bcrypt.hash ( password , 10 ) ;

    const foodPartner = await foodPartnerModel.findOne ( { email } ) ;
    if ( foodPartner ) {
        return res.status ( 400 ).json ( { message : "Something went wrong" } ) ;
    }

    const newFoodPartner = await foodPartnerModel.create ({
        name , 
        businessName,
        phone,
        address,
        email , 
        password : hashedPassword 
    })

    const token = jwt.sign ( { id : newFoodPartner._id } , "m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;
    res.cookie ( "token" , token ) ;
    res.status ( 201 ).json ({
        message : "Food Partner registered successfully" ,
        foodPartner : {
            id : newFoodPartner._id ,
            name : newFoodPartner.name ,
            email : newFoodPartner.email,
            businessName : newFoodPartner.businessName ,
            phone : newFoodPartner.phone ,
            address : newFoodPartner.address
        }
    })
}


async function loginFoodPartner ( req , res ) {
    const { email , password } = req.body ;
    const foodPartner = await foodPartnerModel.findOne ( { email } ) ;
    if ( !foodPartner ) {
        res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
    }

    const isPasswordValid = await bcrypt.compare ( password , foodPartner.password ) ;
    if ( !isPasswordValid ) {
        res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
    }

    const token = jwt.sign ( { id : foodPartner._id } , "m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=" ) ;
    res.cookie ( "token" , token ) ;
    res.status ( 200 ).json ({
        message : "Food Partner logged in successfully" ,
        foodPartner : {
            id : foodPartner._id ,
            name : foodPartner.name ,
            email : foodPartner.email
        }
    })
}

async function logoutFoodPartner ( req , res ) {
    res.clearCookie ( "token" ) ;
    res.status ( 200 ).json ( { message : "Food Partner logged out successfully" } ) ;
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}
const userModel = require ( '../models/user.model.js' ) ;
const foodPartnerModel = require ( '../models/foodpartner.model.js' ) ;
const bcrypt = require ( 'bcrypt' ) ;
const jwt = require ( 'jsonwebtoken' ) ;

const JWT_SECRET = process.env.JWT_SECRET ;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d' ;

// Secure cookie options
const cookieOptions = {
    httpOnly : true ,
    secure : process.env.NODE_ENV === 'production' ,
    sameSite : 'strict' ,
    maxAge : 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
} ;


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

        
        const token = jwt.sign ( { id : newUser._id} , JWT_SECRET , { expiresIn : JWT_EXPIRES_IN } ) ;
        res.cookie ("token" , token , cookieOptions ) ;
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

        const token = jwt.sign ( { id : user._id } , JWT_SECRET , { expiresIn : JWT_EXPIRES_IN } ) ;
        res.cookie ( "token" , token , cookieOptions ) ;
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
    res.clearCookie ( "token" , cookieOptions ) ;
    res.status ( 200 ).json ( { message : "User logged out successfully" } ) ;
}

async function getUser(req, res) {
    try {
        const user = req.user;
        res.status(200).json({
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function registerFoodPartner ( req , res ) {
    try {
        const { name , businessName , phone , address , email , password } = req.body ;
        const hashedPassword = await bcrypt.hash ( password , 10 ) ;

        const foodPartner = await foodPartnerModel.findOne ( { email } ) ;
        if ( foodPartner ) {
            return res.status ( 400 ).json ( { message : "Food partner already exists" } ) ;
        }

        const newFoodPartner = await foodPartnerModel.create ({
            name , 
            businessName,
            phone,
            address,
            email , 
            password : hashedPassword 
        })

        const token = jwt.sign ( { id : newFoodPartner._id } , JWT_SECRET , { expiresIn : JWT_EXPIRES_IN } ) ;
        res.cookie ( "token" , token , cookieOptions ) ;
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}


async function loginFoodPartner ( req , res ) {
    try {
        const { email , password } = req.body ;
        const foodPartner = await foodPartnerModel.findOne ( { email } ) ;
        if ( !foodPartner ) {
            return res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
        }

        const isPasswordValid = await bcrypt.compare ( password , foodPartner.password ) ;
        if ( !isPasswordValid ) {
            return res.status ( 400 ).json ( { message : "Invalid email or password" } ) ;
        }

        const token = jwt.sign ( { id : foodPartner._id } , JWT_SECRET , { expiresIn : JWT_EXPIRES_IN } ) ;
        res.cookie ( "token" , token , cookieOptions ) ;
        res.status ( 200 ).json ({
            message : "Food Partner logged in successfully" ,
            foodPartner : {
                id : foodPartner._id ,
                name : foodPartner.name ,
                email : foodPartner.email
            }
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function logoutFoodPartner ( req , res ) {
    res.clearCookie ( "token" , cookieOptions ) ;
    res.status ( 200 ).json ( { message : "Food Partner logged out successfully" } ) ;
}

async function getFoodPartner(req, res) {
    try {
        const foodPartner = req.foodPartner;
        res.status(200).json({
            foodPartner: {
                id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email,
                businessName: foodPartner.businessName,
                phone: foodPartner.phone,
                address: foodPartner.address
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner,
    getFoodPartner
}
const cookieParser = require('cookie-parser');
const express = require ( 'express' ) ;
const authRoutes = require ( './routes/auth.routes.js' ) ;
const foodRoutes = require ( './routes/food.routes.js' ) ;
const app = express ( ) ;
const cors = require ( 'cors' ) ;
const path = require ( 'path' ) ;
const foodPartnerRoutes = require ( './routes/food-partner.routes.js' ) ;

app.use ( express.json ( ) ) ;
app.use ( express.urlencoded ( { extended : true } ) ) ;
app.use ( cookieParser() ) ;
app.use ( cors ( { origin : 'http://localhost:5173' , 
    credentials : true } ) ) ;

app.use ( '/api/auth' , authRoutes ) ;
app.use ( '/api/food' , foodRoutes ) ;
app.use ( '/api/food-partner' , foodPartnerRoutes ) ;


module.exports = app ;
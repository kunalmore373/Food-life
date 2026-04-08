const cookieParser = require('cookie-parser');
const express = require ( 'express' ) ;
const authRoutes = require ( './routes/auth.routes.js' ) ;
const foodRoutes = require ( './routes/food.routes.js' ) ;
const app = express ( ) ;
const cors = require ( 'cors' ) ;
const path = require ( 'path' ) ;
const foodPartnerRoutes = require ( './routes/food-partner.routes.js' ) ;

const errorHandler = require('./middleware/error.middleware');

app.use ( express.json ( ) ) ;
app.use ( express.urlencoded ( { extended : true } ) ) ;
app.use ( cookieParser() ) ;
app.use ( cors ( { origin : 'http://localhost:5173' , 
    credentials : true } ) ) ;

const commentRoutes = require('./routes/comment.routes.js');

app.use ( '/api/auth' , authRoutes ) ;
app.use ( '/api/food' , foodRoutes ) ;
app.use ( '/api/food-partner' , foodPartnerRoutes ) ;
app.use ( '/api/comments' , commentRoutes ) ;

app.use(errorHandler);

module.exports = app ;
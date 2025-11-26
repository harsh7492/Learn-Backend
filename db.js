//connection established
require('dotenv').config();
const mongoose=require('mongoose')
// const url= 'mongodb://127.0.0.1:27017/hotels'
const url = process.env.MONGO;
// console.log('Mongo URL:', process.env.url);
//establish connection
//default parameters
mongoose.connect(url)
const db=mongoose.connection;
//used as object return to conection
//event listner action perform db established
db.on('connected',()=>{
    console.log('db connected');
})
db.on('error',()=>{
    console.log('db error');
})
db.on('disconnected',()=>{
    console.log('db disconnected');
})
module.exports=db;
// const mongoose = require('mongoose');

// const url = 'mongodb://127.0.0.1:27017/hotels';

// mongoose.connect(url)
//   .then(() => console.log('DB connected'))
//   .catch((error) => console.log('DB connection error:', error));

// const db = mongoose.connection;

// db.on('disconnected', () => {
//   console.log('DB disconnected');
// });

// module.exports = db;

// const js='{"name":"Harsh"}';
// const data=JSON.parse(js);
// console.log(data,typeof data);
// const j={"name":"Harsh"};
// const d=JSON.stringify(j);
// console.log(d,typeof d);
require('dotenv').config();
// Debug environment variables
console.log('🔍 Environment Variables Debug:');
console.log('PORT:', process.env.PORT);
console.log('MONGO:', process.env.MONGO ? '✅ Present' : '❌ Missing');
console.log('All env vars with MONGO:', Object.keys(process.env).filter(key => key.includes('MONGO')));


const express = require('express')
const app = express();
const db = require('./db');
const Person = require('./models/person')
const Menu=require('./models/menu');
// const bodyParser = require('body-parser');
// app.use(bodyParser.json())

app.use(express.json())

//blueprint
//get method
app.get('/', (req, res) => {
    res.send('<h1>Welcome</h1>')
})
app.get('/chicken', (req, res) => {
    const a = {
        name: "harsg",
        age: 12
    }
    res.send(a);
})

const pr=require('./Routes/router');
app.use('/person',pr);

const m=require('./Routes/menu')
app.use('/menu',m);

const PORT=process.env.PORT ||3000;
app.listen(PORT, () => {
    console.log(`http://localhost:3000/`);
})
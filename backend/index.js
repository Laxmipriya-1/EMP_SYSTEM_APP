const express = require('express');
const app = express();
const bodyParser = require('body-parser');


require('dotenv').config();
const PORT = process.env.PORT || 8080;
require('./Models/db');

const EmployeeRouter = require('./Routes/EmployeeRoutes');
const cors =require("cors");


app.use(cors({
    origin: "http://localhost:3000",
}));
app.use(bodyParser.json());

app.get('/', (req,res) =>{
    res.send('Employee Mgn Server is running')
})

app.use('/api/employees', EmployeeRouter);

app.listen(PORT, () =>{
    console.log(`Server is running on ${PORT} ` );
})

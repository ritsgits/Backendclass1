// Server Instantiate
const express = require('express');
const app = express();

//Activate he server on port 3000
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

const bodyParser = require('body-parser');
app.use(bodyParser.json());


//Routes
app.get('/', (request, response) => {
    response.send("Hello Jee Kaise hain aap sab");
})

app.post('/', (request,response) => {
  const {name,brand} = request.body;
  console.log(name);
  console.log(brand);
  response.send("Cars Submitted Successfully");
})

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myDatabase')

.then(() => {
    console.log("Connected to the database successfully");
})
.catch((error) => {
    console.error("Database connection error:", error);
});
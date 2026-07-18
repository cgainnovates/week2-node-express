require ('dotenv').config();

const express = require('express');
const requestLogger = require('./logger.js');
const app = express();
const port = process.env.PORT;
const users = {};
let nextId = 1;
app.use(express.json());
app.use(requestLogger);
app.get('/', (req, res) =>{
  res.send("My Week 2 API!");
});
app.post('/user', (req, res) =>{
  const {name, email} = req.body;
  console.log(req.body);
  if (!name || !email){
    return res.status(400).json({
      error: "Missing required fields: 'name', 'email'"
    });
  };
  const id = nextId++;
  users[id] = {name, email};
  res.status(201).json({
    message: `Hello ${name}`,
    id
  });
});
app.get('/user/:id', (req, res) =>{
  const id = req.params.id;
  const user = users[id];
  if(!user){
    return res.status(404).json({
      error: `User ${id} not found`
    });
  };
  res.send(`User ${id} Profile: ${JSON.stringify(user)}`)
});
app.listen(port, () =>{
  console.log(`App is now running : http://localhost:${port}`)
});
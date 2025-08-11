// Move to app.js and bring promise

const log = console.log;
const express = require('express');
const { connectDB } = require('./src/databases/mongo.js');
require('dotenv').config();
connectDB();

// models
const userModel = require('./src/models/user.model.js')

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.post('/registration', async (req, res) => {
  const { username, email, phoneNumber, pfp, shippingAddress, billingAddress} = req.body;
  console.log(username);
  if (!username || !email || !phoneNumber) {
    return res.status(400).send('Please fill out all the required fields');
  }
  if (await userModel.findOne({email:email})) {
    return res.status(401).send('Email already exists, try with a different email');
  }

  await userModel.create(req.body)

  // For now, just send a success response
  res.send('Registration successful');
});

app.get('/lol', (req, res) => {
  res.send('Hello, World!');
});


app.listen(port, () => log(`Server is running on port ${port}.\n\n`));


// Import the express module
const express = require('express');

const validator = require('validator');

// Create an instance of express
const app = express();

// Sample data array
const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];


// Greetings route with a single message
app.get('/greetings/:username', (req, res) => {
  const username = req.params.username;
  res.send(`What a delight it is to see you once more, ${username}.`);
});

// Roll route with validator
app.get('/roll/:number', (req, res) => {
  const numberParam = req.params.number;

  // Use validator to check if the param is an integer
  if (!validator.isInt(numberParam)) {
    return res.send('You must specify a number.');
  }

  const maxNumber = parseInt(numberParam, 10);
  const rolled = Math.floor(Math.random() * (maxNumber + 1));

  res.send(`You rolled a ${rolled}.`);
});

// Collectibles route
app.get('/collectibles/:index', (req, res) => {
  const indexParam = req.params.index;

  // Validate index is an integer
  if (!validator.isInt(indexParam)) {
    return res.send('Invalid index.');
  }

  const index = parseInt(indexParam, 10);
  const item = collectibles[index];

  if (!item) {
    return res.send('This item is not yet in stock. Check back soon!');
  }

  res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);
});

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello, world!');
});

// Make the app listen on port 3000
app.listen(3000, () => {
  console.log('Server is running!');
});

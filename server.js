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
// Sample data array
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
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

// Using Query Parameters route
app.get('/hello', (req, res) => {

    const name = req.query.name ;
    const age = req.query.age ;
  res.send(`Hello there, ${name}! I hear you are ${age} years old.`);
});

// Filter Shoes by Query Parameters
app.get("/shoes", (req, res) => {
  const queryFilter = req.query;
  let filteredShoes = shoes;
  if (queryFilter.type) {
    filteredShoes = filteredShoes.filter(
      (shoe) => shoe.type === queryFilter.type
    );
  }
  if (queryFilter["min-price"]) {
    const minPrice = Number(queryFilter["min-price"]);
    if (!isNaN(minPrice)) {
      filteredShoes = filteredShoes.filter((shoe) => shoe.price >= minPrice);
    }
  }
  if (queryFilter["max-price"]) {
    const maxPrice = Number(queryFilter["max-price"]);
    if (!isNaN(maxPrice)) {
      filteredShoes = filteredShoes.filter((shoe) => shoe.price <= maxPrice);
    }
  }
  res.send(filteredShoes);
});




// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello, world!');
});

// Make the app listen on port 3000
app.listen(3000, () => {
  console.log('Server is running!');
});

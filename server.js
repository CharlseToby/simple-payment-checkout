// Load environment variables from .env file
require('dotenv').config(); 

const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// A route to render our payment page
app.get('/pay', (req, res) => {
    // Render the index.ejs template and pass the public key to it
    res.render('index', {
        flutterwavePublicKey: process.env.FLUTTERWAVE_PUBLIC_KEY
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/pay`);
});
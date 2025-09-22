const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const port = 2345;

// Instance of express
const app = express();

// Mysql connection

// Configuring view engine
app.set('view engine', 'ejs');
// Configurations
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded( {extended: true} ));
app.use(bodyParser.json());

// ROUTES
app.get('/', (req, res) => {
    res.render(__dirname + '/views/home.ejs');
})

app.get('/register', (req, res) => {
    res.render(__dirname + '/views/register.ejs');
})


app.listen(port, () => {
    console.log(`App live on ${port}`);
})
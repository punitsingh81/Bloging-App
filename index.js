// express instance creation
const express = require('express');
// create app
const app = express();

// environment variables configuration file import and setup 
require('dotenv').config();
const PORT = process.env.PORT || 5000;

//  link app middlewares ,express.json ksath
app.use(express.json());

// import blog router
const blog = require("./routes/blog");

// mount the blog router
app.use("/api/v1", blog);

//  function import with database connection
const connectWithDB = require('./config/database');
connectWithDB();

// start the server
app.listen(PORT, () => {
    console.log(`Server is running on port PORT`,PORT);
});

// default route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Blogging App</h1>');
});



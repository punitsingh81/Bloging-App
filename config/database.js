const mongoose = require('mongoose');

// environment variables configuration file import and setup
require('dotenv').config();

// database connection function

const connectWithDB = () => {
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log('Connected to the database successfully');
    })
    .catch((error) => {
        console.error('Error connecting to the database:', error);
        console.log(error);
        // fail the app if we cannot connect to the database
        process.exit(1);
    });
};

module.exports = connectWithDB;
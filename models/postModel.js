// import mongoose
const mongoose = require('mongoose');

// route handler
const postSchema = new mongoose.Schema({
    // post ka title kya hai
    title:{
        type:String,
        required:true,
    },
    // post ka content kya hai
    body:{
        type:String,
        required:true,
    },
    // post konse or kisne likha hai
    likes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Like',// reference to like model
    }],
    // konse or kitne comments hai
    comments:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Comment',// reference to comment model
    }]
});


// export
module.exports = mongoose.model('Post',postSchema);
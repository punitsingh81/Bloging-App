const mongoose = require('mongoose');

// route handler
const commentSchema = new mongoose.Schema({
    // kis post pe comment kiya hai
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Post',// reference to post model
    },
      // kis user ne comment kiya hai
    user:{
        type:String,
        required:true,
    },
    // comment ka content
    body:{
        type:String,
        required:true, 
    }
});

// export
module.exports = mongoose.model('Comment',commentSchema);
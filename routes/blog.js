const express = require('express');
const router = express.Router();

// // import the controller functions
const {dummyLink,likePost,unLikePost} = require("../controllers/LikeController");
const {createPost,getAllPosts} = require("../controllers/PostController");
const { createComment } = require('../controllers/CommentController');
// const {createComment} = require("../controllers/CommentController");


// // mapping create
router.get("/likes/dummy",dummyLink);
router.post("/comments/create",createComment);
router.post("/posts/create",createPost);
router.get("/posts",getAllPosts);
router.post("/likes/like",likePost);
router.post("/likes/unlike",unLikePost);


// router.get("/comments/create",createComment);

// // export
module.exports = router;
// module.express = router;
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { factory, drop } = require('./data/mount')

const { getStoredPosts, storePosts } = require('./data/posts');

const app = express();
const port = 8080;

app.use(bodyParser.json());

app.use(cors({
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.get('/posts', async (req, res) => {
  const savedPosts = await getStoredPosts();
  try {
    await new Promise((resolve, reject) => setTimeout(() => resolve(), 200));
    res.json({ posts: savedPosts });
  } catch (error) {
    console.log(error);
  }
  
});

app.get('/posts/seed', (req, res) =>{
  factory();
  res.redirect('/posts');
});

app.get('/posts/drop', (req, res) =>{
  drop();
  res.redirect('/posts');
});

app.get('/posts/:id', async (req, res) => {
  const savedPosts = await getStoredPosts();
  const post = savedPosts.find((post) => post.id === req.params.id);
  res.json({ post });
});

app.post('/posts', async (req, res) => {
  const existingPosts = await getStoredPosts();
  const postData = req.body;
  const newPost = {
    ...postData,
    id: Math.random().toString(),
  };
  const updatedPosts = [newPost, ...existingPosts];
  await storePosts(updatedPosts);
  res.status(201).json({ message: 'Stored new post.', post: newPost });
});

app.listen(port, ()=>{console.log("dummy backend running ", port)});

app.put('/posts/:id', async (req, res)=>{
  try {
    const savedPosts = await getStoredPosts();
    const post = savedPosts.findIndex((post) => post.id === req.params.id);
    const postData = req.body;
    const editPost = {
      ...postData
    }

   savedPosts.splice(post, 1, editPost);

    await storePosts(savedPosts);
    res.status(202).json({ message: `Updated post ${postData.id}`, post: editPost });
  } catch (error) {
    res.error(error);
  }
  
});

app.delete('/posts/:id', async (req, res)=>{
  try {
    const savedPosts = await getStoredPosts();
    const post = savedPosts.findIndex((post) => post.id === req.params.id)
    
    console.log(`Trying to delete post: ${post} at index: ${post.id}`)

    savedPosts.splice(post, 1);
    await storePosts(savedPosts);
    res.status(200).json({ message: "Post deleted successfully "});
  } catch (error) {
    res.error(error);
  }

});
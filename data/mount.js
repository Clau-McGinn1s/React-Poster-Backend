const fs = require('node:fs/promises');
const { storePosts } = require('./posts');
const casual = require('casual');

function factory(loops = 15, seed=250){
    casual.seed(seed);
    let posts = [];
    for (let i = 0; i < loops; i++) {
        const newPost = {
            name : casual.full_name,
            content : casual.sentence,
            id: Math.random().toString(),
        }
        posts = [
            ...posts,
            newPost
        ];
    }

    storePosts(posts);
}

function drop(){
    storePosts([]);
}

exports.factory = factory;
exports.drop = drop;
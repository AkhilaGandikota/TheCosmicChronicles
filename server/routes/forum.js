const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Default posts to show when database is empty
const defaultPosts = [
    {
        title: "Latest James Webb Telescope Discoveries",
        category: "Space News",
        content: "What are your thoughts on the recent discoveries made by the James Webb Space Telescope? Let's discuss the implications for our understanding of the early universe.",
        author: "SpaceEnthusiast",
        createdAt: new Date("2023-08-15"),
        replies: [],
        views: 47
    },
    {
        title: "Tips for Amateur Astrophotography",
        category: "Technical Questions",
        content: "I'm new to astrophotography and looking for advice on equipment and techniques. What's the best way to start capturing deep sky objects?",
        author: "StarGazer",
        createdAt: new Date("2023-08-14"),
        replies: [],
        views: 32
    }
];

// Get all posts
router.get('/posts', async (req, res) => {
    try {
        let posts = await Post.find().sort({ createdAt: -1 });
        
        // If no posts exist, return default posts
        if (posts.length === 0) {
            // Save default posts to database
            try {
                await Post.insertMany(defaultPosts);
                posts = await Post.find().sort({ createdAt: -1 });
            } catch (error) {
                console.error('Error inserting default posts:', error);
                // If database insert fails, just return default posts directly
                return res.json(defaultPosts);
            }
        }
        
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new post
router.post('/posts', async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        category: req.body.category,
        replies: [] // Initialize with empty replies array
    });

    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add a reply to a post
router.post('/posts/:id/reply', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.replies.push({
            content: req.body.content,
            author: req.body.author
        });

        const updatedPost = await post.save();
        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router; 
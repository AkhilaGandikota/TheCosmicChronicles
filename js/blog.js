// Load blog posts from localStorage or use sample data if empty
let blogPosts = JSON.parse(localStorage.getItem('blogPosts')) || [
    {
        id: 1,
        title: "James Webb Telescope Makes Groundbreaking Discovery",
        category: "Discoveries",
        excerpt: "The James Webb Space Telescope has revealed unprecedented details about distant galaxies...",
        image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7",
        date: "2024-01-15",
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "SpaceX's Latest Mission to Mars",
        category: "Space Missions",
        excerpt: "SpaceX successfully launched its newest rocket designed for Mars exploration...",
        image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2",
        date: "2024-01-12",
        readTime: "4 min read"
    }
];

// Save posts to localStorage
function savePosts() {
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
}

// DOM Elements
const blogGrid = document.getElementById('blog-posts');
const categoryButtons = document.querySelectorAll('.category-btn');
const modal = document.getElementById('blogModal');
const writeBtn = document.querySelector('.write-blog-btn');
const closeBtn = document.querySelector('.close');
const blogForm = document.getElementById('blogForm');
let currentCategory = 'All';

// Modal event listeners
writeBtn.addEventListener('click', () => {
    modal.classList.add('show');
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    blogForm.reset();
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        blogForm.reset();
    }
});

// Display blog posts
function displayPosts(posts) {
    blogGrid.innerHTML = posts.map(post => `
        <div class="blog-card">
            <img src="${post.image}" alt="${post.title}" class="blog-image">
            <div class="blog-content">
                <div class="blog-category">${post.category}</div>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <span>${post.date} · ${post.readTime}</span>
                    <div class="blog-actions">
                        <button class="read-more" onclick="showFullPost(${post.id})">Read More →</button>
                        <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Show full post content
function showFullPost(id) {
    const post = blogPosts.find(post => post.id === id);
    if (!post) return;

    const fullPostModal = document.createElement('div');
    fullPostModal.className = 'modal show';
    fullPostModal.innerHTML = `
        <div class="modal-content full-post">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <img src="${post.image}" alt="${post.title}" class="full-post-image">
            <div class="full-post-content">
                <div class="blog-category">${post.category}</div>
                <h2>${post.title}</h2>
                <div class="post-meta">
                    <span>${post.date} · ${post.readTime}</span>
                </div>
                <div class="post-body">
                    ${post.content || post.excerpt}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(fullPostModal);

    fullPostModal.addEventListener('click', (e) => {
        if (e.target === fullPostModal) {
            fullPostModal.remove();
        }
    });
}

// Delete post function
function deletePost(id) {
    if (confirm('Are you sure you want to delete this blog post?')) {
        blogPosts = blogPosts.filter(post => post.id !== id);
        savePosts();
        filterPosts();
    }
}

// Handle blog submission
blogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('blogTitle').value;
    const category = document.getElementById('blogCategory').value;
    const content = document.getElementById('blogContent').value;
    const imageFile = document.getElementById('blogImage').files[0];
    
    if (!title || !category || !content) {
        alert('Please fill in all required fields');
        return;
    }

    // Create a new blog post object
    const newPost = {
        id: Date.now(), // Unique ID based on timestamp
        title: title,
        category: category,
        excerpt: content.substring(0, 150) + (content.length > 150 ? '...' : ''),
        image: imageFile ? URL.createObjectURL(imageFile) : 'https://images.unsplash.com/photo-1543722530-d2c3201371e7',
        date: new Date().toISOString().split('T')[0],
        readTime: Math.max(1, Math.ceil(content.split(' ').length / 200)) + ' min read'
    };
    
    try {
        // Add new post and save
        blogPosts.unshift(newPost);
        savePosts();
        
        // Update display
        filterPosts();
        modal.classList.remove('show');
        blogForm.reset();
        alert('Blog post published successfully!');
    } catch (error) {
        console.error('Error saving blog post:', error);
        alert('Failed to publish blog post. Please try again.');
    }
});

// Filter posts by category
function filterPosts() {
    const filtered = currentCategory === 'All' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === currentCategory);
    displayPosts(filtered);
}

// Category button event listeners
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentCategory = button.textContent;
        filterPosts();
    });
});

// Initial display
displayPosts(blogPosts);
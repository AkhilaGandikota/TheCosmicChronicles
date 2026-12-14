// Forum data storage
let forumTopics = JSON.parse(localStorage.getItem('forumTopics')) || [
    {
        id: 1,
        title: "Latest James Webb Telescope Discoveries",
        category: "Space News",
        content: "What are your thoughts on the recent discoveries made by the James Webb Space Telescope? Let's discuss the implications for our understanding of the early universe.",
        author: "SpaceEnthusiast",
        date: "2023-08-15",
        replies: 0,
        views: 45
    },
    {
        id: 2,
        title: "Tips for Amateur Astrophotography",
        category: "Technical Questions",
        content: "I'm new to astrophotography and looking for advice on equipment and techniques. What's the best way to start capturing deep sky objects?",
        author: "StarGazer",
        date: "2023-08-14",
        replies: 0,
        views: 32
    }
];

// Replies storage
let topicReplies = JSON.parse(localStorage.getItem('topicReplies')) || {};

// DOM Elements
const modal = document.getElementById('topicModal');
const replyModal = document.getElementById('replyModal');
const createTopicBtn = document.querySelector('.create-topic-btn');
const closeBtn = document.querySelector('.close');
const closeReplyBtn = document.querySelector('.close-reply');
const topicForm = document.getElementById('topicForm');
const replyForm = document.getElementById('replyForm');
const forumTopicsContainer = document.getElementById('forum-topics');
const categoryButtons = document.querySelectorAll('.category-btn');
let currentTopicId = null;

// Topic Modal Event Listeners
createTopicBtn.addEventListener('click', () => {
    modal.classList.add('show');
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    topicForm.reset();
});

// Reply Modal Event Listeners
closeReplyBtn.addEventListener('click', () => {
    replyModal.classList.remove('show');
    replyForm.reset();
});

// Window click events for modals
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        topicForm.reset();
    }
    if (e.target === replyModal) {
        replyModal.classList.remove('show');
        replyForm.reset();
    }
});

// Topic Creation
topicForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userName = localStorage.getItem('userName') || 'Anonymous';
    
    const newTopic = {
        id: Date.now(),
        title: document.getElementById('topicTitle').value,
        category: document.getElementById('topicCategory').value,
        content: document.getElementById('topicContent').value,
        author: userName,
        date: new Date().toISOString().split('T')[0],
        replies: 0,
        views: 0
    };

    forumTopics.unshift(newTopic);
    localStorage.setItem('forumTopics', JSON.stringify(forumTopics));
    displayTopics(forumTopics);
    
    modal.classList.remove('show');
    topicForm.reset();
});

// Reply Creation
replyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userName = localStorage.getItem('userName') || 'Anonymous';
    
    const newReply = {
        id: Date.now(),
        content: document.getElementById('replyContent').value,
        author: userName,
        date: new Date().toISOString().split('T')[0],
        image: document.getElementById('replyImage').files[0] ? URL.createObjectURL(document.getElementById('replyImage').files[0]) : null
    };

    // Initialize replies array if needed
    if (!topicReplies[currentTopicId]) {
        topicReplies[currentTopicId] = [];
    }

    // Add reply and update counts
    topicReplies[currentTopicId].push(newReply);
    updateTopicReplyCount(currentTopicId);
    
    // Save to localStorage
    localStorage.setItem('topicReplies', JSON.stringify(topicReplies));
    
    // Update display
    displayTopics(forumTopics);
    
    replyModal.classList.remove('show');
    replyForm.reset();
});

// Category Filtering
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const category = button.dataset.category;
        const filteredTopics = category === 'all' 
            ? forumTopics 
            : forumTopics.filter(topic => topic.category === category);
        
        displayTopics(filteredTopics);
    });
});

// Topic Management Functions
function updateTopicReplyCount(topicId) {
    const topic = forumTopics.find(t => t.id === topicId);
    if (topic) {
        topic.replies = topicReplies[topicId] ? topicReplies[topicId].length : 0;
        localStorage.setItem('forumTopics', JSON.stringify(forumTopics));
    }
}

function incrementViewCount(topicId) {
    const topic = forumTopics.find(t => t.id === topicId);
    if (topic) {
        topic.views++;
        localStorage.setItem('forumTopics', JSON.stringify(forumTopics));
    }
}

function deleteTopic(topicId) {
    const topicElement = document.querySelector(`.topic-card[data-id="${topicId}"]`);
    if (!topicElement) return;

    const confirmDelete = createConfirmDialog(
        'Delete Topic',
        'Are you sure you want to delete this topic? This action cannot be undone.',
        'Delete',
        'Cancel'
    );

    confirmDelete.then(confirmed => {
        if (confirmed) {
            // Add deleting animation
            topicElement.classList.add('deleting');
            
            // Wait for animation to complete
            setTimeout(() => {
                // Remove from data
                forumTopics = forumTopics.filter(topic => topic.id !== topicId);
                delete topicReplies[topicId]; // Clean up replies
                
                // Update storage
                localStorage.setItem('forumTopics', JSON.stringify(forumTopics));
                localStorage.setItem('topicReplies', JSON.stringify(topicReplies));
                
                // Update display
                displayTopics(forumTopics);
            }, 300); // Match animation duration
        }
    });
}

function createConfirmDialog(title, message, confirmText, cancelText) {
    return new Promise((resolve) => {
        const dialog = document.createElement('div');
        dialog.className = 'modal confirm-dialog show';
        
        dialog.innerHTML = `
            <div class="modal-content">
                <h3>${title}</h3>
                <p>${message}</p>
                <div class="dialog-actions">
                    <button class="btn-secondary" id="cancelBtn">${cancelText}</button>
                    <button class="btn-danger" id="confirmBtn">${confirmText}</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(dialog);
        
        const confirmBtn = dialog.querySelector('#confirmBtn');
        const cancelBtn = dialog.querySelector('#cancelBtn');
        
        function closeDialog(result) {
            dialog.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(dialog);
                resolve(result);
            }, 300);
        }
        
        confirmBtn.onclick = () => closeDialog(true);
        cancelBtn.onclick = () => closeDialog(false);
        dialog.onclick = (e) => {
            if (e.target === dialog) closeDialog(false);
        };
    });
}

function replyToTopic(topicId) {
    currentTopicId = topicId;
    replyModal.classList.add('show');
    incrementViewCount(topicId);
    displayTopics(forumTopics);
}

// Display Functions
function displayReplies(topicId) {
    const replies = topicReplies[topicId] || [];
    if (replies.length === 0) return '';
    
    return `
        <div class="replies-section">
            ${replies.map(reply => `
                <div class="reply-card">
                    <div class="reply-header">
                        <div class="reply-meta">
                            <span>By ${reply.author}</span>
                            <span>${reply.date}</span>
                        </div>
                        <button class="delete-reply-btn" onclick="deleteReply(${topicId}, ${reply.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="reply-content">
                        ${reply.content}
                        ${reply.image ? `<div class="reply-image"><img src="${reply.image}" alt="Reply image"></div>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Add delete reply function
function deleteReply(topicId, replyId) {
    if (confirm('Are you sure you want to delete this reply?')) {
        topicReplies[topicId] = topicReplies[topicId].filter(reply => reply.id !== replyId);
        updateTopicReplyCount(topicId);
        localStorage.setItem('topicReplies', JSON.stringify(topicReplies));
        displayTopics(forumTopics);
    }
}

function displayTopics(topics) {
    forumTopicsContainer.innerHTML = topics.map(topic => `
        <div class="topic-card" data-id="${topic.id}">
            <div class="topic-header">
                <h3 class="topic-title">${topic.title}</h3>
                <div class="topic-actions">
                    <span class="topic-category">${topic.category}</span>
                    <button class="delete-btn" onclick="deleteTopic(${topic.id})" title="Delete topic">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="topic-meta">
                <span>By ${topic.author}</span>
                <span>${topic.date}</span>
            </div>
            <div class="topic-content">
                ${topic.content}
            </div>
            <div class="topic-footer">
                <div class="topic-stats">
                    <span><i class="fas fa-reply"></i> ${topic.replies} replies</span>
                    <span><i class="fas fa-eye"></i> ${topic.views} views</span>
                </div>
                <button class="reply-btn" onclick="replyToTopic(${topic.id})">Reply</button>
            </div>
            ${displayReplies(topic.id)}
        </div>
    `).join('');
}

// Initialize display
displayTopics(forumTopics);
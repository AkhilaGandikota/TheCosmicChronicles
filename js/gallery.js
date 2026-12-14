const STORAGE_KEY = 'uploadedImages';
const galleryGrid = document.querySelector('.gallery-grid');
const lightbox = document.getElementById('lightbox');
let currentImageIndex = 0;

const sampleImages = {
    planets: [
        { src: 'https://i.pinimg.com/736x/ef/c8/42/efc8423e631bf4d978abffde8cd5fab6.jpg', title: 'Mars Surface', desc: 'The red planet captured by Perseverance Rover' },
        { src: '../assets/images/gallery/planets/jupiter.jpg', title: 'Jupiter', desc: 'Giant gas planet with its famous red spot' },
        { src: '../assets/images/gallery/planets/saturn.jpg', title: 'Saturn Rings', desc: 'The stunning rings of Saturn' },
        { src: '../assets/images/gallery/planets/venus.jpg', title: 'Venus', desc: 'The morning star in ultraviolet light' }
    ],
    nebulae: [
        { src: '../assets/images/gallery/nebulae/crab.jpg', title: 'Crab Nebula', desc: 'Supernova remnant in Taurus' },
        { src: '../assets/images/gallery/nebulae/orion.jpg', title: 'Orion Nebula', desc: 'Star-forming region in Orion constellation' },
        { src: '../assets/images/gallery/nebulae/helix.jpg', title: 'Helix Nebula', desc: 'The Eye of God nebula' }
    ],
    galaxies: [
        { src: '../assets/images/gallery/galaxies/andromeda.jpg', title: 'Andromeda', desc: 'Our nearest spiral galaxy neighbor' },
        { src: '../assets/images/gallery/galaxies/sombrero.jpg', title: 'Sombrero Galaxy', desc: 'Distinctive galaxy with bright nucleus' },
        { src: '../assets/images/gallery/galaxies/whirlpool.jpg', title: 'Whirlpool Galaxy', desc: 'Grand design spiral galaxy' }
    ],
    missions: [
        { src: '../assets/images/gallery/missions/apollo11.jpg', title: 'Apollo 11', desc: 'First human moon landing mission' },
        { src: '../assets/images/gallery/missions/jwst.jpg', title: 'James Webb', desc: 'Most powerful space telescope' },
        { src: '../assets/images/gallery/missions/perseverance.jpg', title: 'Perseverance', desc: 'Mars exploration rover' }
    ]
};

// Gallery items data structure
let galleryItems = [
    {
        id: 'mars1',
        title: 'Mars Surface',
        description: 'Captured by NASA\'s Perseverance Rover',
        category: 'planets',
        imageUrl: 'https://i.pinimg.com/736x/f4/65/8d/f4658d4b9ffff840d91268db11568d11.jpg',
        likes: 0
    },
    {
        id: 'nebula1',
        title: 'Crab Nebula',
        description: 'A supernova remnant in Taurus',
        category: 'nebulae',
        imageUrl: 'https://i.pinimg.com/736x/73/4c/0b/734c0b54eed1e793e504c249968beaf5.jpg',
        likes: 0
    },
    {
        id: 'galaxy1',
        title: 'Andromeda Galaxy',
        description: 'Our nearest spiral galaxy neighbor',
        category: 'galaxies',
        imageUrl: 'https://i.pinimg.com/736x/ea/b2/2d/eab22deca49895cc2b7017f4c0783f21.jpg',
        likes: 0
    },
    {
        id: 'jupiter1',
        title: 'Jupiter\'s Great Red Spot',
        description: 'The iconic storm on Jupiter captured by Juno spacecraft',
        category: 'planets',
        imageUrl: 'https://i.pinimg.com/736x/ef/c8/42/efc8423e631bf4d978abffde8cd5fab6.jpg'
    },
    {
        id: 'saturn1',
        title: 'Saturn\'s Rings',
        description: 'The stunning ring system of Saturn captured by Cassini',
        category: 'planets',
        imageUrl: 'https://i.pinimg.com/736x/0c/9c/a1/0c9ca1c4ddf2bc6c8bc96b66c4cdf739.jpg'
    },
    {
        id: 'nebula2',
        title: 'Orion Nebula',
        description: 'A stellar nursery where new stars are born',
        category: 'nebulae',
        imageUrl: 'https://i.pinimg.com/736x/fa/dc/b2/fadcb2b308e8b17670833c74c1d1e52c.jpg'
    },
    {
        id: 'galaxy2',
        title: 'Whirlpool Galaxy',
        description: 'M51 - A grand design spiral galaxy',
        category: 'galaxies',
        imageUrl: 'https://i.pinimg.com/736x/d1/0e/8e/d10e8e08da7e7b7613b4ea4e46f78731.jpg'
    },
    {
        id: 'mission1',
        title: 'International Space Station',
        description: 'Humanity\'s home in low Earth orbit',
        category: 'missions',
        imageUrl: 'https://i.pinimg.com/736x/e8/7d/c3/e87dc3b4db4724f547b74eb5e8c45684.jpg'
    },
    {
        id: 'mission2',
        title: 'Hubble Space Telescope',
        description: 'Our eye in the sky since 1990',
        category: 'missions',
        imageUrl: 'https://i.pinimg.com/736x/96/f2/cf/96f2cf1eb291f14f72de80b12b3576c9.jpg'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing gallery...');
    initializeGallery();
});

function initializeGallery() {
    // Load stored images
    loadStoredImages();
    
    // Setup upload button
    setupUploadButton();
    
    // Setup filters
    setupFilters();

    // Add some sample images if gallery is empty
    addSampleImages();
}

function addSampleImages() {
    const storedImages = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (storedImages.length === 0) {
        const sampleImages = [
            {
                id: 'sample_1',
                title: 'Mars Surface',
                desc: 'The red planet captured by Perseverance Rover',
                category: 'planets',
                src: 'https://i.pinimg.com/736x/ef/c8/42/efc8423e631bf4d978abffde8cd5fab6.jpg'
            },
            {
                id: 'sample_2',
                title: 'Andromeda Galaxy',
                desc: 'Our nearest spiral galaxy neighbor',
                category: 'galaxies',
                src: 'https://i.pinimg.com/736x/ea/b2/2d/eab22deca49895cc2b7017f4c0783f21.jpg'
            },
        ];

        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleImages));
        loadStoredImages(); // Reload the gallery with sample images
    }
}

function loadStoredImages() {
    console.log('Loading stored images...');
    const storedImages = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const galleryGrid = document.querySelector('.gallery-grid');
    
    if (!galleryGrid) {
        console.error('Gallery grid not found!');
        return;
    }

    console.log(`Found ${storedImages.length} images to display`);
    galleryGrid.innerHTML = ''; // Clear existing items
    
    storedImages.forEach(imageData => {
        const item = createGalleryItem(imageData);
        galleryGrid.appendChild(item);
    });
}

function createGalleryItem(imageData) {
    const item = document.createElement('article');
    item.className = 'gallery-item';
    item.dataset.category = imageData.category;
    item.dataset.id = imageData.id;
    
    item.innerHTML = `
        <div class="gallery-item-inner">
            <img src="${imageData.src}" alt="${imageData.title}" loading="lazy">
            <div class="item-overlay">
                <h3>${imageData.title}</h3>
                <p>${imageData.desc}</p>
                <div class="item-actions">
                    <button class="like-btn" title="Like">
                        <i class="far fa-heart"></i>
                        <span class="like-count">0</span>
                    </button>
                    <button class="delete-btn" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    // Add delete functionality
    const deleteBtn = item.querySelector('.delete-btn');
    deleteBtn.onclick = (e) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this image?')) {
            // Remove from localStorage
            const storedImages = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            const updatedImages = storedImages.filter(img => img.id !== imageData.id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedImages));
            
            // Remove from DOM with animation
            item.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => item.remove(), 300);
        }
    };

    // Add like functionality
    const likeBtn = item.querySelector('.like-btn');
    const likeCount = likeBtn.querySelector('.like-count');
    likeBtn.onclick = (e) => {
        e.stopPropagation();
        const isLiked = likeBtn.classList.toggle('liked');
        const currentLikes = parseInt(likeCount.textContent || '0');
        likeCount.textContent = isLiked ? currentLikes + 1 : currentLikes - 1;
    };

    return item;
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter items
            const items = document.querySelectorAll('.gallery-item');
            items.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function setupUploadButton() {
    const uploadBtn = document.querySelector('.upload-btn');
    if (!uploadBtn) {
        console.error('Upload button not found!');
        return;
    }

    uploadBtn.addEventListener('click', () => {
        // Create file input
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        document.body.appendChild(fileInput);

        // Trigger file selection
        fileInput.click();

        // Handle file selection
        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                validateAndProcessImage(e.target.files[0]);
            }
            // Clean up
            document.body.removeChild(fileInput);
        });
    });
}

function validateAndProcessImage(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    if (file.size > 5000000) {
        alert('Image size should be less than 5MB');
        return;
    }

    const modal = createUploadModal(file);
    document.body.appendChild(modal);
}

function createUploadModal(file) {
    const modal = document.createElement('div');
    modal.className = 'upload-modal active';
    
    modal.innerHTML = `
        <div class="modal-content space-theme">
            <span class="close-modal">&times;</span>
            <h3 class="modal-title">
                <i class="fas fa-rocket"></i>
                Share Your Space Discovery
            </h3>
            <div class="preview-container">
                <img src="${URL.createObjectURL(file)}" alt="Preview">
            </div>
            <div class="form-group category-group">
                <label for="imageCategory">
                    <i class="fas fa-star"></i> Select Category
                </label>
                <div class="custom-select">
                    <select id="imageCategory" class="cosmic-input" required>
                        <option value="" disabled selected>Select your discovery type</option>
                        <option value="planets">🪐 Planets & Moons</option>
                        <option value="nebulae">✨ Nebulae & Star Clusters</option>
                        <option value="galaxies">🌌 Galaxies & Deep Space</option>
                        <option value="missions">🚀 Space Missions & Technology</option>
                    </select>
                </div>
            </div>
            <div class="form-group title-group">
                <label for="imageTitle">
                    <i class="fas fa-heading"></i> Discovery Title
                </label>
                <input type="text" 
                    id="imageTitle" 
                    class="cosmic-input"
                    placeholder="Name your cosmic discovery..." 
                    required>
            </div>
            <div class="form-group desc-group">
                <label for="imageDesc">
                    <i class="fas fa-align-left"></i> Discovery Story
                </label>
                <textarea 
                    id="imageDesc" 
                    class="cosmic-input"
                    placeholder="Tell us about your cosmic discovery..." 
                    required
                    rows="3"></textarea>
            </div>
            <div class="modal-actions">
                <button type="button" id="cancelUpload" class="btn-secondary">
                    <i class="fas fa-times"></i> Cancel
                </button>
                <button type="button" id="submitUpload" class="btn-primary">
                    <i class="fas fa-paper-plane"></i> Share Discovery
                </button>
            </div>
        </div>
    `;

    // Close button functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.onclick = () => modal.remove();

    // Cancel button functionality
    const cancelBtn = modal.querySelector('#cancelUpload');
    cancelBtn.onclick = () => modal.remove();

    // Submit functionality
    const submitBtn = modal.querySelector('#submitUpload');
    submitBtn.onclick = () => {
        const category = modal.querySelector('#imageCategory').value;
        const title = modal.querySelector('#imageTitle').value;
        const desc = modal.querySelector('#imageDesc').value;

        if (!category || !title || !desc) {
            alert('Please fill in all fields');
            return;
        }

        addImageToGallery(file, category, title, desc);
        modal.remove();
    };

    return modal;
}

function addImageToGallery(file, category, title, desc) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = {
            src: e.target.result,
            title: title,
            desc: desc,
            category: category,
            id: 'img_' + Date.now()
        };

        // Save to localStorage
        const storedImages = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        storedImages.push(imageData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storedImages));

        // Add to DOM
        const galleryGrid = document.querySelector('.gallery-grid');
        const newItem = createGalleryItem(imageData);
        galleryGrid.insertBefore(newItem, galleryGrid.firstChild);
    };
    reader.readAsDataURL(file);
}

function initializeLightbox() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            lightbox.classList.add('active');
            // Add your lightbox logic here
        });
    });

    lightbox.querySelector('.close-btn').addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
}
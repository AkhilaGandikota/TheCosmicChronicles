document.addEventListener('DOMContentLoaded', () => {
    // Modal handling
    const modal = document.getElementById('upload-modal');
    const uploadBtn = document.getElementById('upload-btn');
    const closeBtn = document.querySelector('.close');
    const uploadForm = document.getElementById('paper-upload-form');
    const searchInput = document.getElementById('research-search');
    const categoryItems = document.querySelectorAll('.category-list li');
    
    let currentCategory = 'all';
    let researchPapers = JSON.parse(localStorage.getItem('researchPapers')) || [
        {
            id: 1,
            title: "Dark Matter Distribution in Galaxy Clusters",
            authors: "Dr. Sarah Johnson, Dr. Michael Chen",
            category: "astrophysics",
            abstract: "An analysis of dark matter distribution patterns in nearby galaxy clusters using gravitational lensing data...",
            pdfUrl: "https://arxiv.org/archive/astro-ph"
        },
        {
            id: 2,
            title: "Exoplanet Atmospheric Composition Study",
            authors: "Prof. James Wilson",
            category: "astronomy",
            abstract: "Spectroscopic analysis of atmospheres in recently discovered exoplanets in the habitable zone...",
            pdfUrl: "https://arxiv.org/archive/astro-ph.EP"
        },
        {
            id: 3,
            title: "Lunar Base Construction: Engineering Challenges",
            authors: "Dr. Elena Rodriguez, Prof. Thomas Chang",
            category: "space-exploration",
            abstract: "A comprehensive analysis of engineering challenges and solutions for establishing permanent lunar settlements, including radiation protection, resource utilization, and habitat design...",
            pdfUrl: "https://ntrs.nasa.gov/citations/lunar-exploration"
        },
        {
            id: 4,
            title: "The Origin of Cosmic Inflation",
            authors: "Dr. Alexander White, Dr. Maria Petrova",
            category: "cosmology",
            abstract: "An in-depth examination of the cosmic inflation theory, exploring new evidence from the cosmic microwave background radiation and its implications for our understanding of the early universe...",
            pdfUrl: "https://arxiv.org/archive/astro-ph.CO"
        },
        {
            id: 5,
            title: "Mars Subsurface Water Mapping",
            authors: "Dr. James Carter, Dr. Lisa Wong",
            category: "space-exploration",
            abstract: "Using ground-penetrating radar data from Mars orbiters to map potential subsurface water ice deposits for future Mars missions and settlement planning...",
            pdfUrl: "https://ntrs.nasa.gov/citations/mars-exploration"
        },
        {
            id: 6,
            title: "Dark Energy and the Expanding Universe",
            authors: "Prof. David Miller, Dr. Sophie Anderson",
            category: "cosmology",
            abstract: "New insights into the nature of dark energy and its role in the accelerating expansion of the universe, based on recent observations from space telescopes...",
            pdfUrl: "https://arxiv.org/archive/astro-ph.CO"
        }
    ];

    // Open modal
    uploadBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Handle paper upload
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newPaper = {
            id: researchPapers.length + 1,
            title: document.getElementById('paper-title').value,
            authors: document.getElementById('paper-authors').value,
            category: document.getElementById('paper-category').value,
            abstract: document.getElementById('paper-abstract').value,
            pdfUrl: URL.createObjectURL(document.getElementById('paper-file').files[0])
        };

        researchPapers.unshift(newPaper);
        localStorage.setItem('researchPapers', JSON.stringify(researchPapers));
        renderPapers();
        uploadForm.reset();
        modal.style.display = 'none';
    });

    // Handle category filtering
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            categoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentCategory = item.dataset.category;
            renderPapers();
        });
    });

    // Handle search
    searchInput.addEventListener('input', renderPapers);

    function renderPapers() {
        const searchTerm = searchInput.value.toLowerCase();
        const container = document.getElementById('papers-container');
        
        const filteredPapers = researchPapers.filter(paper => {
            const matchesSearch = paper.title.toLowerCase().includes(searchTerm) ||
                                paper.authors.toLowerCase().includes(searchTerm) ||
                                paper.abstract.toLowerCase().includes(searchTerm);
            const matchesCategory = currentCategory === 'all' || paper.category === currentCategory;
            return matchesSearch && matchesCategory;
        });

        container.innerHTML = filteredPapers.map(paper => `
            <div class="paper-card" data-id="${paper.id}" data-category="${paper.category}">
                <div class="paper-header">
                    <div class="paper-title-section">
                        <h3>${paper.title}</h3>
                        <p class="authors">By: ${paper.authors}</p>
                        <span class="category">${paper.category.split('-').map(word => 
                            word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}</span>
                    </div>
                    <div class="paper-actions">
                        <button class="paper-delete-btn" onclick="deletePaper(${paper.id})" title="Delete paper">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <p class="abstract">${paper.abstract}</p>
                <a href="${paper.pdfUrl}" class="download-btn" target="_blank">
                    <i class="fas fa-download"></i> Download PDF
                </a>
            </div>
        `).join('');
    }

    // Initial render
    renderPapers();
});

// Delete paper function
function deletePaper(paperId) {
    const paperElement = document.querySelector(`.paper-card[data-id="${paperId}"]`);
    if (!paperElement) return;

    createConfirmDialog(
        'Delete Research Paper',
        'Are you sure you want to delete this research paper? This action cannot be undone.',
        'Delete',
        'Cancel'
    ).then(confirmed => {
        if (confirmed) {
            // Add deleting animation
            paperElement.classList.add('deleting');
            
            // Wait for animation to complete
            setTimeout(() => {
                // Remove from data
                researchPapers = researchPapers.filter(paper => paper.id !== paperId);
                
                // Update storage
                localStorage.setItem('researchPapers', JSON.stringify(researchPapers));
                
                // Update display
                renderPapers();
            }, 300); // Match animation duration
        }
    });
}

// Confirmation dialog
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
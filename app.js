document.addEventListener('DOMContentLoaded', function() {
    
    const modal = document.getElementById('custom-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal');
    const modalOkBtn = document.getElementById('modal-ok');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const fab = document.getElementById('fab');
    const loadMoreBtn = document.getElementById('load-more');
    const searchInput = document.getElementById('search-input');
    const mobileSearchInput = document.getElementById('mobile-search-input');
    const searchButton = document.getElementById('search-button');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const priceButtons = document.querySelectorAll('.price-button');

    // Function: Modal dakhavane
    function showModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.remove('hidden');
        // Animation sathi
        setTimeout(() => {
            modalContent.classList.remove('scale-95');
            modalContent.classList.add('scale-100');
        }, 10);
    }

    // Function: Modal lapavne
    function hideModal() {
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    // Function: Toast message dakhavane
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000); // 3 seconds nantar lapel
    }

    // ===== Event Listeners Add Kele Aahet =====
    
    // Modal events
    closeModalBtn.addEventListener('click', hideModal);
    modalOkBtn.addEventListener('click', hideModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal(); // Modal chya baher click kele tar modal close hoil
        }
    });

    // Floating Action Button
    fab.addEventListener('click', function() {
        showModal('Chat with Us', 'B2B leads aani pricing sathi aamchya team shi sampark kara.');
    });

    // Load More Button
    loadMoreBtn.addEventListener('click', function() {
        // Here you would typically fetch more products from a server
        this.innerHTML = `<span class="spinner"></span> Loading...`;
        this.disabled = true;

        setTimeout(() => {
            this.innerHTML = `Load More Products`;
            this.disabled = false;
            showToast('More products loading is simulated!');
            // Real madhe cards add karave lagtil
        }, 1500);
    });
    
    // Search functionality simulation
    function handleSearch() {
        const query = searchInput.value || mobileSearchInput.value;
        if (query.trim() === '') {
            showToast('Please enter a product or service name.');
            // Shake effect sathi
            searchInput.style.animation = 'shake 0.5s';
            mobileSearchInput.style.animation = 'shake 0.5s';
            setTimeout(() => {
                searchInput.style.animation = '';
                mobileSearchInput.style.animation = '';
            }, 500);
            return;
        }
        showModal('Search Results', `Searching for: "${query}". Real search logic would run here.`);
        searchInput.value = ''; // Clear input
        mobileSearchInput.value = '';
    }

    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    mobileSearchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Mobile Menu Button - simple toggle logic
    mobileMenuButton.addEventListener('click', function() {
        showToast('Mobile menu toggle logic not fully implemented in this clone.');
    });

    // Get Best Price buttons
    priceButtons.forEach(button => {
        const card = button.closest('.product-card');
        const productName = card.querySelector('h3').textContent;
        button.addEventListener('click', function() {
            showModal('Get Best Price for', `You are interested in: ${productName}. Please share your details to get a quote.`);
        });
    });

    // Initial Toast to welcome user
    setTimeout(() => {
        showToast('👋 Welcome to the Professional IndiaMART Clone Frontend!');
    }, 1000);
});



document.addEventListener('DOMContentLoaded', function() {
    // 1. Element Selectors - Required for the provided code
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const fab = document.getElementById('fab');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const searchButton = document.getElementById('searchButton');
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    
    // Modal Elements (assumed IDs based on usage)
    const customModal = document.getElementById('customModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOkBtn = document.getElementById('modalOkBtn');

    // 2. Missing Functions (Implied by the provided code)
    
    // Function: Modal dakhavane
    function showModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        customModal.style.display = 'block';
    }

    // Function: Modal band karne
    function hideModal() {
        customModal.style.display = 'none';
    }

    // ----------------------------------------------------
    // Your Provided Code Starts Here
    // ----------------------------------------------------
    
    // Function: Toast dakhavane
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Modal band karnyache buttons
    closeModalBtn.addEventListener('click', hideModal);
    modalOkBtn.addEventListener('click', hideModal);

    // FAB button click event
    fab.addEventListener('click', function() {
        showModal('Chat Support', 'Aapan chat support system add karu shakato. Ha ek demo aahe.');
    });

    // Load More button click event
    loadMoreBtn.addEventListener('click', function() {
        // Loading effect
        loadMoreBtn.innerHTML = '<div class="spinner"></div> Loading...';
        loadMoreBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showToast('5 more products loaded successfully!');
            loadMoreBtn.innerHTML = 'Load More Products';
            loadMoreBtn.disabled = false;
        }, 1500);
    });

    // Search functionality
    function performSearch() {
        let searchValue = searchInput.value || mobileSearchInput.value;

        if (searchValue) {
            // Search animation
            // Note: The original searchButton innerHTML uses an SVG and text. We only need to show the spinner here.
            searchButton.innerHTML = '<div class="spinner"></div>'; 
            
            setTimeout(() => {
                showModal('Search', 'Tumhi search kela: ' + searchValue + '. Pan database naslyamule ha search kam karnar nahi.');
                // Restore search button content (assumes the structure includes an SVG and a <span>)
                searchButton.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg><span>Search</span>';
            }, 1000);
        } else {
            // Shake animation for empty search
            // The 'shake' animation must be defined in the CSS file.
            searchInput.style.animation = 'shake 0.5s';
            mobileSearchInput.style.animation = 'shake 0.5s';
            setTimeout(() => {
                searchInput.style.animation = '';
                mobileSearchInput.style.animation = '';
            }, 500);
            
            showModal('Error', 'Please, kahi tari search term enter kara.');
        }
    }

    // Search button click event
    searchButton.addEventListener('click', performSearch);
    
    // Enter key press in search inputs
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    mobileSearchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Mobile menu button
    mobileMenuButton.addEventListener('click', function() {
        showModal('Mobile Menu', 'Ha mobile menu aahe. Yethun navigation options access karu shakata.');
    });

    // 2. Sarv 'Get Best Price' buttons sathi code
    const priceButtons = document.querySelectorAll('.price-button');
    
    priceButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Button animation
            button.innerHTML = '<div class="spinner"></div> Processing...';
            
            // Button chya parent (card) madhun product che nav ghyayche
            const card = button.closest('.product-card');
            const productName = card.querySelector('h3').textContent;
            
            setTimeout(() => {
                showModal('Inquiry', 'Tumhi "' + productName + '" sathi inquiry keli aahe. (Ha ek dummy frontend message aahe).');
                button.innerHTML = 'Get Best Price';
            }, 1000);
        });
    });

    // Progress bar animation on scroll
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const width = bar.style.width; // Get the defined width from the HTML/CSS
            bar.style.width = '0%'; // Reset to 0% for the animation start
            setTimeout(() => {
                bar.style.width = width; // Animate to the defined width
            }, 300);
        });
    }

    // Intersection Observer for progress bar animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the element is visible

    // We assume the main content area (or the section containing the bars) is the target.
    // If the progress bars are in a specific section, target that instead, e.g., '.skills-section'.
    const mainSection = document.querySelector('main');
    if (mainSection) {
        observer.observe(mainSection);
    } else {
        console.error("Main element not found for Intersection Observer.");
    }
    
    // Add some random animations to cards on hover
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
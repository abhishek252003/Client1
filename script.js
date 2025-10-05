// Simplified Sketch Artist Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offset = 80;
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(nav => nav.classList.remove('text-accent'));
                this.classList.add('text-accent');
            }
        });
    });
    
    // Form Submission
    const contactForm = document.querySelector('form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Simple validation
            if (name && email && message) {
                // Show success message
                alert('Thank you for your message! I will get back to you soon.');
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
    
    // Image gallery animations
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-fade-in');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                const delay = element.getAttribute('data-delay');
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay);
            }
        });
    };
    
    // Set initial state for animations
    const artworkCards = document.querySelectorAll('.animate-fade-in');
    artworkCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Initial check
    animateOnScroll();
    
    // Add hover effect to gallery images
    const galleryImages = document.querySelectorAll('#portfolio img');
    galleryImages.forEach(img => {
        img.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // First Carousel Functionality
    const carousel1 = document.getElementById('artworkCarousel1');
    const prevBtn1 = document.getElementById('prevBtn1');
    const nextBtn1 = document.getElementById('nextBtn1');
    const indicators1 = document.querySelectorAll('.indicator1');
    
    if (carousel1 && prevBtn1 && nextBtn1 && indicators1.length > 0) {
        let currentIndex1 = 0;
        const totalSlides1 = indicators1.length;
        
        // Update carousel position
        function updateCarousel1() {
            carousel1.style.transform = `translateX(-${currentIndex1 * 100}%)`;
            
            // Update indicators
            indicators1.forEach((indicator, index) => {
                if (index === currentIndex1) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        // Next slide
        function nextSlide1() {
            currentIndex1 = (currentIndex1 + 1) % totalSlides1;
            updateCarousel1();
        }
        
        // Previous slide
        function prevSlide1() {
            currentIndex1 = (currentIndex1 - 1 + totalSlides1) % totalSlides1;
            updateCarousel1();
        }
        
        // Event listeners
        nextBtn1.addEventListener('click', nextSlide1);
        prevBtn1.addEventListener('click', prevSlide1);
        
        // Indicator click events
        indicators1.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex1 = index;
                updateCarousel1();
            });
        });
        
        // Auto-advance carousel every 4 seconds
        setInterval(nextSlide1, 4000);
    }
    
    // Second Carousel Functionality (now above About section)
    const carousel2 = document.getElementById('artworkCarousel2');
    const prevBtn2 = document.getElementById('prevBtn2');
    const nextBtn2 = document.getElementById('nextBtn2');
    const indicators2 = document.querySelectorAll('.indicator2');
    
    if (carousel2 && prevBtn2 && nextBtn2 && indicators2.length > 0) {
        let currentIndex2 = 0;
        const totalSlides2 = indicators2.length;
        
        // Update carousel position
        function updateCarousel2() {
            carousel2.style.transform = `translateX(-${currentIndex2 * 100}%)`;
            
            // Update indicators
            indicators2.forEach((indicator, index) => {
                if (index === currentIndex2) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        // Next slide
        function nextSlide2() {
            currentIndex2 = (currentIndex2 + 1) % totalSlides2;
            updateCarousel2();
        }
        
        // Previous slide
        function prevSlide2() {
            currentIndex2 = (currentIndex2 - 1 + totalSlides2) % totalSlides2;
            updateCarousel2();
        }
        
        // Event listeners
        nextBtn2.addEventListener('click', nextSlide2);
        prevBtn2.addEventListener('click', prevSlide2);
        
        // Indicator click events
        indicators2.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex2 = index;
                updateCarousel2();
            });
        });
        
        // Auto-advance carousel every 6 seconds
        setInterval(nextSlide2, 6000);
    }
    
    // Load More Artwork Button Functionality
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const galleryContainer = document.querySelector('#portfolio .grid');
    
    // Additional artwork data (using unused images with divine/abstract themes)
    const additionalArtwork = [
        {
            image: 'images/IMG-20251005-WA0063.jpg',
            title: 'Sacred Urban Sanctuaries',
            description: 'Pen and ink cityscape with divine architectural elements',
            medium: 'Pen and ink',
            year: '2020'
        },
        {
            image: 'images/IMG-20251005-WA0064.jpg',
            title: 'Divine Flora Illumination',
            description: 'Detailed sacred botanical composition study',
            medium: 'Colored pencil',
            year: '2021'
        },
        {
            image: 'images/IMG-20251005-WA0065.jpg',
            title: 'Ancient Wisdom Portrait',
            description: 'Charcoal character study of enlightened being',
            medium: 'Charcoal',
            year: '2022'
        },
        {
            image: 'images/IMG-20251005-WA0066.jpg',
            title: 'Celestial Dimensions',
            description: 'Graphite landscape of transcendent realms',
            medium: 'Graphite',
            year: '2021'
        },
        {
            image: 'images/IMG-20251005-WA0067.jpg',
            title: 'Spiritual Fauna Study',
            description: 'Wildlife sketch of sacred creatures',
            medium: 'Ink',
            year: '2023'
        },
        {
            image: 'images/IMG-20251005-WA0068.jpg',
            title: 'Transcendent Abstract Forms',
            description: 'Experimental composition of ethereal forms',
            medium: 'Mixed media',
            year: '2022'
        },
        {
            image: 'images/IMG-20251005-WA0069.jpg',
            title: 'Divine Urban Melody',
            description: 'Urban life sketch of inspired musician',
            medium: 'Charcoal',
            year: '2023'
        },
        {
            image: 'images/IMG-20251005-WA0075.jpg',
            title: 'Sacred Bloom Arrangement',
            description: 'Floral composition study with spiritual symbolism',
            medium: 'Colored pencil',
            year: '2021'
        },
        {
            image: 'images/IMG-20251005-WA0076.jpg',
            title: 'Ethereal Movement Study',
            description: 'Dynamic pose study of celestial entities',
            medium: 'Graphite',
            year: '2022'
        },
        {
            image: 'images/IMG-20251005-WA0078.jpg',
            title: 'Luminous Abstraction',
            description: 'Abstract study of light and shadow interplay',
            medium: 'Charcoal and Pastel',
            year: '2023'
        },
        {
            image: 'images/IMG-20251005-WA0079.jpg',
            title: 'Cosmic Fragmentation',
            description: 'Fragmented view of celestial bodies and cosmic phenomena',
            medium: 'Ink and Graphite',
            year: '2022'
        },
        {
            image: 'images/IMG-20251005-WA0080.jpg',
            title: 'Mystical Landscape',
            description: 'Enchanting landscape capturing ethereal beauty',
            medium: 'Watercolor',
            year: '2023'
        }
    ];
    
    // Track loaded artwork to avoid duplication
    let loadedArtwork = [];
    
    if (loadMoreBtn && galleryContainer) {
        loadMoreBtn.addEventListener('click', function() {
            // Create a copy of additional artwork and shuffle it
            let artworkToLoad = [...additionalArtwork];
            
            // Shuffle the array to randomize the order
            for (let i = artworkToLoad.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [artworkToLoad[i], artworkToLoad[j]] = [artworkToLoad[j], artworkToLoad[i]];
            }
            
            // Load 3 random pieces of artwork
            let loadedCount = 0;
            for (let i = 0; i < artworkToLoad.length && loadedCount < 3; i++) {
                const artwork = artworkToLoad[i];
                
                // Skip if already loaded
                if (loadedArtwork.includes(artwork.image)) {
                    continue;
                }
                
                // Mark as loaded
                loadedArtwork.push(artwork.image);
                loadedCount++;
                
                // Create artwork card
                const artworkCard = document.createElement('div');
                artworkCard.className = 'bg-white rounded-lg overflow-hidden shadow-lg transform transition duration-500 hover:scale-105 opacity-0 translate-y-4 animate-fade-in';
                artworkCard.setAttribute('data-delay', '100');
                
                artworkCard.innerHTML = `
                    <div class="h-64 overflow-hidden">
                        <img src="${artwork.image}" alt="${artwork.title}" class="w-full h-full object-cover transition duration-700 hover:scale-110" loading="lazy">
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-2">${artwork.title}</h3>
                        <p class="text-gray-600 mb-4">${artwork.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-primary">${artwork.year}</span>
                            <button class="view-btn text-primary hover:text-secondary" data-image="${artwork.image}" data-title="${artwork.title}" data-description="${artwork.description}" data-medium="${artwork.medium}" data-year="${artwork.year}">
                                <i class="fas fa-expand"></i> View
                            </button>
                        </div>
                    </div>
                `;
                
                // Add to gallery
                galleryContainer.appendChild(artworkCard);
                
                // Apply animation
                setTimeout(() => {
                    artworkCard.style.opacity = '1';
                    artworkCard.style.transform = 'translateY(0)';
                }, 100);
            }
            
            // Hide button if all artwork is loaded
            if (loadedArtwork.length >= additionalArtwork.length) {
                loadMoreBtn.textContent = 'All Artwork Loaded';
                loadMoreBtn.disabled = true;
                loadMoreBtn.classList.add('opacity-50', 'cursor-not-allowed');
                loadMoreBtn.classList.remove('hover:bg-primary', 'hover:text-light');
            }
            
            // Add event listeners to new view buttons
            addViewButtonListeners();
        });
    }
    
    // View Button Functionality
    function addViewButtonListeners() {
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(button => {
            button.addEventListener('click', function() {
                const image = this.getAttribute('data-image');
                const title = this.getAttribute('data-title');
                const description = this.getAttribute('data-description');
                const medium = this.getAttribute('data-medium');
                const year = this.getAttribute('data-year');
                
                // Create modal
                createArtworkModal(image, title, description, medium, year);
            });
        });
    }
    
    // Initialize view button listeners for existing buttons
    addViewButtonListeners();
    
    // Create artwork modal
    function createArtworkModal(image, title, description, medium, year) {
        // Remove existing modal if present
        const existingModal = document.getElementById('artworkModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create modal
        const modal = document.createElement('div');
        modal.id = 'artworkModal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fade';
        modal.innerHTML = `
            <div class="bg-white modal-content max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4 modal-header">
                        <h3 class="text-2xl font-bold">${title}</h3>
                        <button id="closeModal" class="modal-close-btn text-light hover:text-accent">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>
                    <div class="bg-gray-100 rounded-lg overflow-hidden mb-6">
                        <img src="${image}" alt="${title}" class="w-full h-auto max-h-[60vh] object-contain">
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="text-xl font-bold mb-2 text-dark">Details</h4>
                            <p class="text-gray-600 mb-4">${description}</p>
                            <div class="flex flex-wrap gap-2 mb-4">
                                <span class="bg-gradient-to-r from-primary to-secondary text-light py-1 px-3 rounded-full text-sm">${medium}</span>
                                <span class="bg-gradient-to-r from-secondary to-accent text-light py-1 px-3 rounded-full text-sm">${year}</span>
                            </div>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold mb-2 text-dark">About this piece</h4>
                            <p class="text-gray-600 mb-4">This divine artwork showcases my dedication to capturing the essence of spiritual subjects through careful observation and skilled technique. Each piece is created with attention to detail and emotional depth, representing the sacred in everyday life.</p>
                            <div class="flex flex-wrap gap-2">
                                <button class="border-2 border-primary text-primary hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-light font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105">
                                    <i class="fas fa-heart mr-2"></i>Like
                                </button>
                                <button class="border-2 border-primary text-primary hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-light font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105">
                                    <i class="fas fa-share-alt mr-2"></i>Share
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="mt-6 flex justify-end">
                        <button id="closeModalBtn" class="btn-primary">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to body
        document.body.appendChild(modal);
        document.body.classList.add('modal-open');
        
        // Add event listeners to close buttons
        document.getElementById('closeModal').addEventListener('click', closeModal);
        document.getElementById('closeModalBtn').addEventListener('click', closeModal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }
    
    // Close modal function
    function closeModal() {
        const modal = document.getElementById('artworkModal');
        if (modal) {
            modal.remove();
            document.body.classList.remove('modal-open');
        }
        document.removeEventListener('keydown', closeModal);
    }
    
    // Update active navigation link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-accent');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-accent');
            }
        });
    });
});

// Window Load Event
window.addEventListener('load', function() {
    console.log('Portfolio loaded');
});
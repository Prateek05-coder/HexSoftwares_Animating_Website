// Elite Adventure Hub - Fixed Interactive Application
class EliteAdventureHub {
    constructor() {
        this.isLoading = true;
        this.particles = [];
        this.currentTestimonial = 0;
        this.wizardStep = 1;
        this.selectedFacility = null;
        this.selectedPackage = null;
        this.selectedDate = null;
        this.selectedTime = null;
        this.bookingData = {};
        this.currentGalleryFilter = 'all';
        this.currentGalleryImage = 0;
        this.galleryImages = [];
        this.cursorTrail = [];
        this.scrollProgress = 0;
        
        this.facilityData = {
            vr: { name: 'VR Gaming Arena', price: 45, icon: '🥽' },
            golf: { name: 'Futuristic Mini Golf', price: 25, icon: '🏌️' },
            drone: { name: 'Drone Racing Track', price: 40, icon: '🚁' },
            esports: { name: 'Esports Lounge', price: 30, icon: '🎮' },
            cafe: { name: 'Premium Café', price: 15, icon: '☕' },
            events: { name: 'Event Spaces', price: 200, icon: '🎉' }
        };

        this.packageData = {
            basic: { name: 'Basic Package', multiplier: 1 },
            premium: { name: 'Premium Package', multiplier: 1.5 },
            ultimate: { name: 'Ultimate Package', multiplier: 2.5 }
        };
        
        // Start initialization immediately
        this.init();
    }

    init() {
        console.log('Initializing Elite Adventure Hub...');
        
        setTimeout(() => {
            this.initializeLoading();
        }, 100);
        
        this.initializeCustomCursor();
        this.initializeNavigation();
        this.initializeHeroButtons();
        this.initializeScrollAnimations();
        this.initializeCounters();
        this.initializeFacilities();
        this.initializeExperiences();
        this.initializeEvents();
        this.initializeTestimonials();
        this.initializeContact();
        this.initializeBookingModal();
        this.initializeFacilityModal();
        this.initializeGalleryModal();
        this.initializeBackToTop();
        this.initializeSmoothScroll();
        this.initializeNewsletterSignup();
        this.initializeTouchGestures();
        this.initializePerformanceOptimizations();
         this.initializeVirtualTour(); 
        this.initializeGallery();
    }

    // Fixed Loading Screen
    initializeLoading() {
        console.log('Starting loading sequence...');
        
        const loadingScreen = document.getElementById('loading-screen');
        const progressPercent = document.getElementById('progress-percent');
        
        if (!loadingScreen || !progressPercent) {
            console.error('Loading elements not found');
            this.completeLoading();
            return;
        }
        
        let progress = 0;
        
        const progressInterval = setInterval(() => {
            progress += Math.random() * 15 + 5; // Faster progress
            
            if (progress >= 100) {
                progress = 100;
                progressPercent.textContent = '100%';
                clearInterval(progressInterval);
                
                console.log('Loading complete, starting main application...');
                
                setTimeout(() => {
                    this.completeLoading();
                }, 500);
            } else {
                progressPercent.textContent = Math.floor(progress) + '%';
            }
        }, 80); // Faster interval
    }

    completeLoading() {
        const loadingScreen = document.getElementById('loading-screen');
        
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
        
        this.isLoading = false;
        console.log('Loading screen hidden, starting animations...');
        
        // Start main application features
        this.startMainAnimations();
    }

    startMainAnimations() {
        console.log('Starting main animations...');
        this.initializeParticleSystem();
        this.startTypewriter();
        this.startScrollAnimations();
    }

    // Enhanced Custom Cursor System
    initializeCustomCursor() {
        if (window.innerWidth <= 768) return; // Skip on mobile
        
        const cursor = document.getElementById('cursor');
        if (!cursor) return;
        
        const cursorDot = cursor.querySelector('.cursor-dot');
        const cursorOutline = cursor.querySelector('.cursor-outline');
        const cursorTrail = cursor.querySelector('.cursor-trail');
        
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        let outlineX = 0;
        let outlineY = 0;

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth cursor animation
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.8;
            cursorY += (mouseY - cursorY) * 0.8;
            
            outlineX += (mouseX - outlineX) * 0.3;
            outlineY += (mouseY - outlineY) * 0.3;

            if (cursorDot) {
                cursorDot.style.left = cursorX + 'px';
                cursorDot.style.top = cursorY + 'px';
            }
            
            if (cursorOutline) {
                cursorOutline.style.left = outlineX + 'px';
                cursorOutline.style.top = outlineY + 'px';
            }

            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();

        // Enhanced hover effects
        const interactiveElements = document.querySelectorAll(`
            a, button, .facility-card, .event-card, .gallery-item, 
            .stat-card, .experience-item, .testimonial-nav button,
            .filter-btn, .contact-item, .social-link, .nav__link,
            .magnetic-btn, input, textarea, select
        `);
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
            
            element.addEventListener('mousedown', () => {
                cursor.classList.add('click');
            });
            
            element.addEventListener('mouseup', () => {
                cursor.classList.remove('click');
            });
        });
    }

    // Navigation System
    initializeNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav__link');
        const header = document.getElementById('header');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
        

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    this.scrollToSection(targetId);
                    
                    if (navMenu) {
                        navMenu.classList.remove('active');
                    }
                    if (navToggle) {
                        navToggle.classList.remove('active');
                    }
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu && navToggle && 
                !navMenu.contains(e.target) && 
                !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });

        // Header scroll effect
        let lastScrollY = window.scrollY;
window.addEventListener('scroll', this.throttle(() => {
    const currentScrollY = window.scrollY;
    
    if (header) {
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    lastScrollY = currentScrollY;
}, 16));
        
    }

    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const targetPosition = section.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Hero Section Button Functionality
    initializeHeroButtons() {
        console.log('Initializing hero buttons...');
        
        const bookBtn = document.getElementById('hero-book-btn');
        const tourBtn = document.getElementById('hero-tour-btn');
        const learnBtn = document.getElementById('hero-learn-btn');
        const navBookBtn = document.getElementById('nav-book-btn');

        // Book Experience buttons
        [bookBtn, navBookBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    console.log('Book Experience button clicked');
                    this.openBookingModal();
                });
            }
        });

        // Virtual Tour button
        if (tourBtn) {
            tourBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Virtual Tour button clicked');
                this.startVirtualTour();
            });
        }

        // Learn More button
        if (learnBtn) {
            learnBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Learn More button clicked');
                this.scrollToSection('facilities');
            });
        }
    }

    startVirtualTour() {
        this.showNotification('🎥 Virtual tour starting! Experience our facilities in 360°', 'info');
        
        setTimeout(() => {
            this.showNotification('✨ Explore our VR Gaming Arena with cutting-edge technology!', 'info');
        }, 2000);
        
        setTimeout(() => {
            this.showNotification('🏌️ Check out our futuristic mini golf course!', 'info');
        }, 4000);
        
        setTimeout(() => {
            this.showNotification('🎉 Tour complete! Ready to book your adventure?', 'success');
        }, 6000);
    }

    // Enhanced Typewriter Effect
    initializeTypewriter() {
        setTimeout(() => {
            this.startTypewriter();
        }, 1000);
    }

    startTypewriter() {
        const typewriterElement = document.getElementById('typewriter');
        if (!typewriterElement) return;

        const text = "Elite Adventure Hub";
        let i = 0;

        const typeChar = () => {
            if (i < text.length) {
                typewriterElement.textContent = text.slice(0, i + 1);
                i++;
                setTimeout(typeChar, 100);
            } else {
                setTimeout(() => {
                    typewriterElement.style.borderRight = 'none';
                }, 1000);
            }
        };

        typewriterElement.textContent = '';
        typeChar();
    }

    // Particle System
    initializeParticleSystem() {
        if (this.isLoading) return;
        
        const particleContainer = document.getElementById('hero-particles');
        if (!particleContainer) return;

        const particleCount = window.innerWidth < 768 ? 20 : 40;
        this.particles = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: ${this.getParticleColor()};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1;
                opacity: ${Math.random() * 0.8 + 0.2};
            `;

            const particleObj = {
                element: particle,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1,
                life: Math.random() * 200 + 100,
                maxLife: Math.random() * 200 + 100
            };

            this.particles.push(particleObj);
            particleContainer.appendChild(particle);
        }

        this.animateParticles();
    }

    getParticleColor() {
        const colors = [
            'rgba(0, 242, 254, 0.6)',
            'rgba(255, 107, 107, 0.6)',
            'rgba(102, 126, 234, 0.6)',
            'rgba(50, 184, 198, 0.6)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= 0.5;

            // Bounce off edges
            if (particle.x <= 0 || particle.x >= window.innerWidth) {
                particle.vx *= -1;
                particle.x = Math.max(0, Math.min(window.innerWidth, particle.x));
            }
            if (particle.y <= 0 || particle.y >= window.innerHeight) {
                particle.vy *= -1;
                particle.y = Math.max(0, Math.min(window.innerHeight, particle.y));
            }

            const opacity = particle.life / particle.maxLife;
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
            particle.element.style.opacity = Math.max(0, opacity * 0.8);

            if (particle.life <= 0) {
                particle.x = Math.random() * window.innerWidth;
                particle.y = Math.random() * window.innerHeight;
                particle.vx = (Math.random() - 0.5) * 1;
                particle.vy = (Math.random() - 0.5) * 1;
                particle.life = particle.maxLife;
                particle.element.style.background = this.getParticleColor();
            }
        });

        requestAnimationFrame(() => this.animateParticles());
    }

    // Scroll Animations
    initializeScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        const elementsToAnimate = document.querySelectorAll(`
            .section-header,
            .stat-card,
            .facility-card,
            .experience-item,
            .event-card,
            .gallery-item,
            .contact-item
        `);

        elementsToAnimate.forEach(el => {
            observer.observe(el);
        });
    }

    startScrollAnimations() {
        const visibleElements = document.querySelectorAll('.section-header');
        visibleElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                this.animateElement(el);
            }
        });
    }

    animateElement(element) {
        element.classList.add('animate');
        
        if (element.classList.contains('stat-card')) {
            this.startStatAnimation(element);
        }
    }

    // Counter Animation
    initializeCounters() {
        const statCards = document.querySelectorAll('.stat-card');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startStatAnimation(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statCards.forEach(card => counterObserver.observe(card));
    }

    startStatAnimation(statCard) {
        const target = parseInt(statCard.getAttribute('data-stat'));
        const numberElement = statCard.querySelector('.stat-number');
        
        if (!numberElement || numberElement.hasAttribute('data-animated')) return;
        
        numberElement.setAttribute('data-animated', 'true');
        this.animateCounter(numberElement, target);
    }

    animateCounter(element, target) {
        const duration = 2000;
        const frameDuration = 1000 / 60;
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const currentCount = Math.round(target * progress);

            element.textContent = currentCount;

            if (frame === totalFrames) {
                clearInterval(counter);
                element.textContent = target;
            }
        }, frameDuration);
    }

    // Facility Cards
    initializeFacilities() {
        console.log('Initializing facilities...');
        
        const facilityCards = document.querySelectorAll('.facility-card');
        
        facilityCards.forEach(card => {
            const facilityType = card.getAttribute('data-facility');
            const bookButton = card.querySelector('.facility-book-btn');
            
            if (bookButton) {
                bookButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    console.log('Facility book button clicked:', facilityType);
                    this.openFacilityModal(facilityType);
                });
            }
            
            // Card flip on click
            card.addEventListener('click', () => {
                const inner = card.querySelector('.facility-card__inner');
                if (inner) {
                    const isFlipped = inner.style.transform.includes('rotateY(180deg)');
                    inner.style.transform = isFlipped ? 'rotateY(0deg)' : 'rotateY(180deg)';
                }
            });
        });
    }

    openFacilityModal(facilityType) {
        const facility = this.facilityData[facilityType];
        if (!facility) return;

        const modal = document.getElementById('facility-modal');
        if (!modal) {
            this.showNotification(`Opening ${facility.name} details...`, 'info');
            setTimeout(() => {
                this.openBookingModal(facilityType);
            }, 1000);
            return;
        }

        const heroTitle = document.getElementById('facility-hero-title');
        const bookBtn = modal.querySelector('.facility-modal-book');

        if (heroTitle) heroTitle.textContent = facility.name;
        
        if (bookBtn) {
            bookBtn.onclick = () => {
                this.closeFacilityModal();
                this.openBookingModal(facilityType);
            };
        }

        modal.classList.remove('hidden');
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeFacilityModal() {
        const modal = document.getElementById('facility-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }
    }

    // Experience Selection
    initializeExperiences() {
        console.log('Initializing experiences...');
        
        const experienceItems = document.querySelectorAll('.experience-item');
        
        experienceItems.forEach((item, index) => {
            const button = item.querySelector('.experience-select-btn');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    const experienceIndex = item.getAttribute('data-experience');
                    console.log('Experience selected:', experienceIndex);
                    this.selectExperience(experienceIndex);
                });
            }
            
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 200);
        });
    }

    selectExperience(experienceIndex) {
        this.selectedExperience = experienceIndex;
        this.showNotification('Experience selected! Opening booking wizard...', 'success');
        setTimeout(() => {
            this.openBookingModal();
        }, 500);
    }

    // Events
    initializeEvents() {
        console.log('Initializing events...');
        
        const eventCards = document.querySelectorAll('.event-card');
        
        eventCards.forEach(card => {
            const registerBtn = card.querySelector('.event-register-btn');
            if (registerBtn) {
                registerBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleEventRegistration(card);
                });
            }
        });
    }

    async handleEventRegistration(eventCard) {
        const eventTitle = eventCard.querySelector('h3').textContent;
        const button = eventCard.querySelector('.event-register-btn');
        const originalText = button.textContent;
        
        button.textContent = 'Registering...';
        button.disabled = true;
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const registrations = JSON.parse(localStorage.getItem('event-registrations') || '[]');
            registrations.push({
                event: eventTitle,
                timestamp: new Date().toISOString(),
                id: Date.now()
            });
            localStorage.setItem('event-registrations', JSON.stringify(registrations));
            
            button.textContent = 'Registered ✓';
            button.style.background = 'var(--color-success)';
            
            this.showNotification(`🎉 Successfully registered for ${eventTitle}!`, 'success');
            
        } catch (error) {
            button.textContent = originalText;
            button.disabled = false;
            this.showNotification('Registration failed. Please try again.', 'error');
        }
    }

    // Gallery
   // Fixed Gallery System - COMPLETE WORKING VERSION
// Fixed Gallery with Real Images and Working Modals
initializeGallery() {
    console.log('Initializing gallery with real images...');
    
    // Gallery data with real images for each category
    this.galleryData = [
        {
            id: 1,
            category: 'vr',
            title: 'VR Gaming Arena - Immersive Experience',
            description: 'State-of-the-art VR setup with 8K headsets and haptic feedback',
            image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 2,
            category: 'vr', 
            title: 'VR Adventure Worlds',
            description: 'Multiple virtual worlds to explore and conquer',
            image: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 3,
            category: 'golf',
            title: 'Futuristic Mini Golf Course',
            description: '18 unique holes with LED lighting and interactive obstacles',
            image: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 4,
            category: 'golf',
            title: 'Interactive Golf Holes',
            description: 'Moving platforms and holographic displays enhance gameplay',
            image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cec4540?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 5,
            category: 'drone',
            title: 'Drone Racing Track',
            description: 'Professional FPV drone racing circuit with multiple layouts',
            image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 6,
            category: 'drone',
            title: 'High-Speed Racing Drones',
            description: 'Professional racing drones with FPV goggles for immersive flight',
            image: 'https://images.unsplash.com/photo-1508444845599-5c89863b1ae4?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 7,
            category: 'esports',
            title: 'Professional Gaming Stations',
            description: 'RTX 4090 gaming rigs with 4K displays for competitive play',
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 8,
            category: 'esports',
            title: 'Esports Tournament Arena',
            description: 'Professional tournament setup with live streaming capabilities',
            image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 9,
            category: 'events',
            title: 'Premium Event Space',
            description: 'Flexible event spaces with smart lighting and AV equipment',
            image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop&crop=center&q=80'
        },
        {
            id: 10,
            category: 'cafe',
            title: 'Tech-Enhanced Café',
            description: 'Premium café with digital menus and robotic service',
            image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop&crop=center&q=80'
        }
    ];

    this.createGalleryGrid();
    this.initializeGalleryFilters();
}

createGalleryGrid() {
    const galleryContainer = document.querySelector('.gallery-grid');
    if (!galleryContainer) {
        console.error('Gallery container not found');
        return;
    }

    galleryContainer.innerHTML = '';

    this.galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item animate-on-scroll`;
        galleryItem.setAttribute('data-category', item.category);
        
        galleryItem.innerHTML = `
            <div class="gallery-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="gallery-overlay">
                    <div class="gallery-content">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <button class="gallery-btn view-details-btn" data-index="${index}">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        galleryContainer.appendChild(galleryItem);
        
        // Add click event for view details
        const viewBtn = galleryItem.querySelector('.view-details-btn');
        viewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openGalleryModal(index);
        });
        
        // Add click event for entire item
        galleryItem.addEventListener('click', () => {
            this.openGalleryModal(index);
        });
    });
}

initializeGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = btn.getAttribute('data-filter');
            this.filterGallery(filter);
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

filterGallery(filter) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 100);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

openGalleryModal(index) {
    console.log('Opening gallery modal for item:', index);
    this.currentGalleryImage = index;
    
    let modal = document.getElementById('gallery-modal');
    if (!modal) {
        modal = this.createGalleryModal();
    }
    
    const item = this.galleryData[index];
    
    const imageEl = document.getElementById('gallery-modal-image');
    const titleEl = document.getElementById('gallery-modal-title');
    const descriptionEl = document.getElementById('gallery-modal-description');
    const categoryEl = document.getElementById('gallery-modal-category');
    const counterEl = document.querySelector('.gallery-counter');
    
    if (imageEl) imageEl.src = item.image;
    if (titleEl) titleEl.textContent = item.title;
    if (descriptionEl) descriptionEl.textContent = item.description;
    if (categoryEl) categoryEl.textContent = item.category.toUpperCase();
    if (counterEl) counterEl.textContent = `${index + 1} / ${this.galleryData.length}`;
    
    // Show modal
    modal.classList.remove('hidden');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Fixed Gallery Modal Opening
openGalleryModal(index) {
    console.log('Opening gallery modal for item:', index);
    this.currentGalleryImage = index;
    
    // Get or create modal
    let modal = document.getElementById('gallery-modal');
    
    // If modal doesn't exist, create it
    if (!modal) {
        modal = this.createGalleryModal();
    }
    
    // Update modal content
    this.updateGalleryModalContent(index);
    
    // Show modal
    modal.classList.remove('hidden');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    this.showNotification('Gallery opened successfully!', 'info');
}

// Create Gallery Modal if it doesn't exist
createGalleryModal() {
    const modal = document.createElement('div');
    modal.id = 'gallery-modal';
    modal.className = 'modal gallery-modal hidden';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-container">
            <button class="modal-close">&times;</button>
            <div class="gallery-modal-content">
                <div class="gallery-image-container">
                    <img id="gallery-modal-image" src="" alt="" />
                </div>
                <div class="gallery-modal-info">
                    <h3 id="gallery-modal-title">Gallery Item</h3>
                    <p id="gallery-modal-category">Category</p>
                </div>
                <div class="gallery-modal-nav">
                    <button class="gallery-nav-btn prev-btn">‹ Previous</button>
                    <span class="gallery-counter">1 / 6</span>
                    <button class="gallery-nav-btn next-btn">Next ›</button>
                </div>
            </div>
        </div>
        if (item.video) {
  document.getElementById('gallery-modal-video').style.display = 'block';
  document.getElementById('gallery-modal-image').style.display = 'none';
  document.getElementById('videoSrc').src = item.video;
} else {
  document.getElementById('gallery-modal-video').style.display = 'none';
  document.getElementById('gallery-modal-image').style.display = 'block';
  document.getElementById('gallery-modal-image').src = item.image;
}
            <video id="gallery-modal-video" controls style="display:none; max-width:100%;">
                <source id="videoSrc" src="" type="video/mp4">
                Your browser does not support the video tag.
            </video>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    const prevBtn = modal.querySelector('.prev-btn');
    const nextBtn = modal.querySelector('.next-btn');
    
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeGalleryModal());
    if (overlay) overlay.addEventListener('click', () => this.closeGalleryModal());
    if (prevBtn) prevBtn.addEventListener('click', () => this.previousGalleryImage());
    if (nextBtn) nextBtn.addEventListener('click', () => this.nextGalleryImage());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('show')) return;
        
        switch(e.key) {
            case 'Escape':
                this.closeGalleryModal();
                break;
            case 'ArrowLeft':
                this.previousGalleryImage();
                break;
            case 'ArrowRight':
                this.nextGalleryImage();
                break;
        }
    });
    
    return modal;
}

// Update Gallery Modal Content
updateGalleryModalContent(index) {
    const imageEl = document.getElementById('gallery-modal-image');
    const titleEl = document.getElementById('gallery-modal-title');
    const categoryEl = document.getElementById('gallery-modal-category');
    const counterEl = document.querySelector('.gallery-counter');
    
    const currentImage = this.galleryImages[index];
    
    if (imageEl && currentImage) {
        imageEl.src = currentImage.src;
        imageEl.alt = currentImage.alt;
    }
    
    if (titleEl) titleEl.textContent = currentImage?.title || `Gallery Item ${index + 1}`;
    if (categoryEl) categoryEl.textContent = currentImage?.category || 'General';
    if (counterEl) counterEl.textContent = `${index + 1} / ${this.galleryImages.length}`;
}

// Gallery Navigation
previousGalleryImage() {
    this.currentGalleryImage = this.currentGalleryImage > 0 
        ? this.currentGalleryImage - 1 
        : this.galleryImages.length - 1;
    this.updateGalleryModalContent(this.currentGalleryImage);
}

nextGalleryImage() {
    this.currentGalleryImage = this.currentGalleryImage < this.galleryImages.length - 1 
        ? this.currentGalleryImage + 1 
        : 0;
    this.updateGalleryModalContent(this.currentGalleryImage);
}

// Close Gallery Modal
closeGalleryModal() {
    const modal = document.getElementById('gallery-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    }
}

    filterGallery(filter) {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach((item, index) => {
            const category = item.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            if (shouldShow) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, index * 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        this.currentGalleryFilter = filter;
        this.showNotification(`Showing ${filter === 'all' ? 'all' : filter} gallery items`, 'info');
    }

    openGalleryLightbox(index) {
        this.currentGalleryImage = index;
        const modal = document.getElementById('gallery-modal');
        
        if (!modal) {
            this.showNotification('Gallery lightbox opening...', 'info');
            return;
        }
        
        modal.classList.remove('hidden');
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeGalleryLightbox() {
        const modal = document.getElementById('gallery-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }
    }

    initializeGalleryModal() {
        const modal = document.getElementById('gallery-modal');
        if (!modal) return;
        
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeGalleryLightbox());
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => this.closeGalleryLightbox());
        }
    }

    // Testimonials
    initializeTestimonials() {
        console.log('Initializing testimonials...');
        
        const cards = document.querySelectorAll('.testimonial-card');
        const prevBtn = document.querySelector('.testimonial-prev');
        const nextBtn = document.querySelector('.testimonial-next');
        
        if (!cards.length) return;

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.changeTestimonial(-1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.changeTestimonial(1);
            });
        }

        // Auto-rotate testimonials
        this.testimonialInterval = setInterval(() => {
            this.changeTestimonial(1);
        }, 5000);
    }

    changeTestimonial(direction) {
        const cards = document.querySelectorAll('.testimonial-card');
        
        if (cards.length === 0) return;
        
        cards[this.currentTestimonial].classList.remove('active');
        
        this.currentTestimonial += direction;
        
        if (this.currentTestimonial >= cards.length) {
            this.currentTestimonial = 0;
        } else if (this.currentTestimonial < 0) {
            this.currentTestimonial = cards.length - 1;
        }
        
        cards[this.currentTestimonial].classList.add('active');
    }

    // Contact Form
    initializeContact() {
        console.log('Initializing contact form...');
        
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleContactSubmit(contactForm);
        });

        const inputs = contactForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('input', () => this.validateInput(input));
        });
    }

    validateInput(input) {
        const value = input.value.trim();
        let isValid = true;
        
        switch(input.type) {
            case 'email':
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                break;
            default:
                isValid = value.length >= 2;
        }
        
        input.style.borderColor = isValid ? 'var(--color-border)' : 'var(--color-error)';
        return isValid;
    }

    async handleContactSubmit(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        const inputs = form.querySelectorAll('.form-control');
        let allValid = true;
        inputs.forEach(input => {
            if (!this.validateInput(input)) allValid = false;
        });
        
        if (!allValid) {
            this.showNotification('Please fix the errors in the form', 'error');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        if (btnText) btnText.classList.add('hidden');
        if (btnLoading) btnLoading.classList.remove('hidden');
        submitBtn.disabled = true;

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push({
                ...data,
                timestamp: new Date().toISOString(),
                id: Date.now()
            });
            localStorage.setItem('contacts', JSON.stringify(contacts));
            
            const successElement = form.querySelector('.form-success');
            if (successElement) {
                successElement.classList.remove('hidden');
                successElement.classList.add('show');
            }
            
            form.reset();
            this.showNotification('✅ Message sent successfully!', 'success');
            
        } catch (error) {
            this.showNotification('❌ Failed to send message. Please try again.', 'error');
        } finally {
            if (btnText) btnText.classList.remove('hidden');
            if (btnLoading) btnLoading.classList.add('hidden');
            submitBtn.disabled = false;
        }
    }

    // Newsletter Signup
    initializeNewsletterSignup() {
        const form = document.getElementById('newsletter-form');
        if (!form) return;
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = form.querySelector('input[type="email"]').value;
            const button = form.querySelector('button');
            const originalText = button.textContent;
            
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                this.showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            button.textContent = 'Subscribing...';
            button.disabled = true;
            
            try {
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                const subscribers = JSON.parse(localStorage.getItem('newsletter-subscribers') || '[]');
                if (!subscribers.includes(email)) {
                    subscribers.push(email);
                    localStorage.setItem('newsletter-subscribers', JSON.stringify(subscribers));
                    
                    this.showNotification('🎉 Successfully subscribed to our newsletter!', 'success');
                    form.reset();
                } else {
                    this.showNotification('📧 You are already subscribed!', 'info');
                }
                
            } catch (error) {
                this.showNotification('Failed to subscribe. Please try again.', 'error');
            } finally {
                button.textContent = originalText;
                button.disabled = false;
            }
        });
    }

    // Booking Modal System
    initializeBookingModal() {
        console.log('Initializing booking modal...');
        
        const modal = document.getElementById('booking-modal');
        if (!modal) return;
        
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        const nextBtn = document.getElementById('wizard-next');
        const prevBtn = document.getElementById('wizard-prev');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeBookingModal());
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => this.closeBookingModal());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextWizardStep());
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevWizardStep());
        }

        this.initializeWizardSteps();
    }

    initializeWizardSteps() {
        // Step 1: Facility Selection
        const facilityOptions = document.querySelectorAll('.option-card');
        facilityOptions.forEach(card => {
            card.addEventListener('click', () => {
                facilityOptions.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedFacility = card.getAttribute('data-facility');
            });
        });

        // Step 2: Package Selection
        const packageOptions = document.querySelectorAll('.package-card');
        packageOptions.forEach(card => {
            card.addEventListener('click', () => {
                packageOptions.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedPackage = card.getAttribute('data-package');
            });
        });

        // Step 3: Time Selection
        const timeSlots = document.querySelectorAll('.time-slot');
        const dateInput = document.getElementById('booking-date');
        
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            dateInput.value = today;
            this.selectedDate = today;
            
            dateInput.addEventListener('change', () => {
                this.selectedDate = dateInput.value;
            });
        }
        
        timeSlots.forEach(slot => {
            slot.addEventListener('click', () => {
                timeSlots.forEach(s => s.classList.remove('selected'));
                slot.classList.add('selected');
                this.selectedTime = slot.getAttribute('data-time');
            });
        });
    }

    openBookingModal(preSelectedFacility = null) {
        console.log('Opening booking modal...');
        
        const modal = document.getElementById('booking-modal');
        if (!modal) {
            this.showNotification('Booking system opening...', 'info');
            return;
        }
        
        modal.classList.remove('hidden');
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        this.wizardStep = 1;
        this.updateWizardStep();
        
        if (preSelectedFacility && this.facilityData[preSelectedFacility]) {
            const facilityCard = document.querySelector(`[data-facility="${preSelectedFacility}"]`);
            if (facilityCard) {
                document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
                facilityCard.classList.add('selected');
                this.selectedFacility = preSelectedFacility;
            }
        }
    }

    closeBookingModal() {
        const modal = document.getElementById('booking-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }
    }

    nextWizardStep() {
        if (this.wizardStep < 4) {
            if (this.validateCurrentStep()) {
                this.wizardStep++;
                this.updateWizardStep();
            }
        } else {
            this.completeBooking();
        }
    }

    prevWizardStep() {
        if (this.wizardStep > 1) {
            this.wizardStep--;
            this.updateWizardStep();
        }
    }

    validateCurrentStep() {
        switch(this.wizardStep) {
            case 1:
                if (!this.selectedFacility) {
                    this.showNotification('Please select a facility', 'error');
                    return false;
                }
                return true;
            case 2:
                if (!this.selectedPackage) {
                    this.showNotification('Please select a package', 'error');
                    return false;
                }
                return true;
            case 3:
                if (!this.selectedDate || !this.selectedTime) {
                    this.showNotification('Please select date and time', 'error');
                    return false;
                }
                return true;
            case 4:
                return true;
            default:
                return true;
        }
    }

    updateWizardStep() {
        const progressSteps = document.querySelectorAll('.progress-step');
        const wizardSteps = document.querySelectorAll('.wizard-step');
        const nextBtn = document.getElementById('wizard-next');
        const prevBtn = document.getElementById('wizard-prev');

        progressSteps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 <= this.wizardStep);
        });

        wizardSteps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === this.wizardStep);
        });

        if (prevBtn) {
            prevBtn.style.display = this.wizardStep > 1 ? 'block' : 'none';
        }
        
        if (nextBtn) {
            nextBtn.textContent = this.wizardStep === 4 ? 'Complete Booking' : 'Next Step';
        }

        if (this.wizardStep === 4) {
            this.updateBookingSummary();
        }
    }

    updateBookingSummary() {
        const facilityEl = document.getElementById('summary-facility');
        const packageEl = document.getElementById('summary-package');
        const datetimeEl = document.getElementById('summary-datetime');
        const totalEl = document.getElementById('summary-total');

        const facility = this.facilityData[this.selectedFacility];
        const packageInfo = this.packageData[this.selectedPackage];

        if (facility && packageInfo) {
            if (facilityEl) facilityEl.textContent = facility.name;
            if (packageEl) packageEl.textContent = packageInfo.name;
            if (datetimeEl) datetimeEl.textContent = `${this.selectedDate} at ${this.selectedTime}`;
            
            const basePrice = facility.price;
            const totalPrice = Math.round(basePrice * packageInfo.multiplier);
            if (totalEl) totalEl.textContent = `$${totalPrice}`;
        }
    }

    async completeBooking() {
        const nextBtn = document.getElementById('wizard-next');
        if (nextBtn) {
            nextBtn.textContent = 'Processing...';
            nextBtn.disabled = true;
        }

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            
            const booking = {
                id: Date.now(),
                facility: this.selectedFacility,
                package: this.selectedPackage,
                date: this.selectedDate,
                time: this.selectedTime,
                timestamp: new Date().toISOString(),
                status: 'confirmed'
            };
            
            bookings.push(booking);
            localStorage.setItem('bookings', JSON.stringify(bookings));
            
            this.showNotification('🎉 Booking confirmed! Check your email for details.', 'success');
            
            setTimeout(() => {
                this.closeBookingModal();
                this.resetBookingWizard();
            }, 1500);
            
        } catch (error) {
            this.showNotification('❌ Booking failed. Please try again.', 'error');
        } finally {
            if (nextBtn) {
                nextBtn.textContent = 'Complete Booking';
                nextBtn.disabled = false;
            }
        }
    }

    resetBookingWizard() {
        this.wizardStep = 1;
        this.selectedFacility = null;
        this.selectedPackage = null;
        this.selectedDate = null;
        this.selectedTime = null;
        
        document.querySelectorAll('.option-card, .package-card, .time-slot').forEach(el => {
            el.classList.remove('selected');
        });
    }

    initializeFacilityModal() {
        const modal = document.getElementById('facility-modal');
        if (!modal) return;
        
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeFacilityModal());
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => this.closeFacilityModal());
        }
    }

    // Back to Top Button
    initializeBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', this.throttle(() => {
            const scrolled = window.pageYOffset;
            
            if (scrolled > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }, 16));

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth Scroll
    initializeSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href && href.length > 1) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    this.scrollToSection(targetId);
                }
            });
        });
    }

    // Touch Gestures
    initializeTouchGestures() {
        if (window.innerWidth > 768) return;
        
        // Add touch gesture support for testimonials
        const testimonialSlider = document.querySelector('.testimonials-slider');
        if (testimonialSlider) {
            let touchStartX = 0;
            
            testimonialSlider.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
            });
            
            testimonialSlider.addEventListener('touchend', (e) => {
                const touchEndX = e.changedTouches[0].clientX;
                const deltaX = touchEndX - touchStartX;
                
                if (Math.abs(deltaX) > 50) {
                    if (deltaX > 0) {
                        this.changeTestimonial(-1);
                    } else {
                        this.changeTestimonial(1);
                    }
                }
            });
        }
    }

    // Performance Optimizations
    initializePerformanceOptimizations() {
        // Simple performance monitoring
        if (performance.mark) {
            performance.mark('app-initialized');
        }
    }

    // Notification System
    showNotification(message, type = 'info', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            background: var(--color-surface);
            border: 2px solid;
            border-radius: 12px;
            color: var(--color-text);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
            z-index: 10001;
            max-width: 350px;
            min-width: 280px;
            transform: translateX(100%) scale(0.8);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            font-weight: 500;
        `;
        
        const colors = {
            success: 'var(--color-success)',
            error: 'var(--color-error)',
            warning: 'var(--color-warning)',
            info: 'var(--color-info)'
        };
        
        notification.style.borderColor = colors[type];
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="font-size: 18px;">${icons[type] || 'ℹ️'}</div>
                <div style="flex: 1;">${message}</div>
                <button style="background: none; border: none; font-size: 18px; cursor: pointer; opacity: 0.6;" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0) scale(1)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%) scale(0.8)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 400);
        }, duration);
        
        return notification;
    }

    // Utility Functions
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    initializeTourButtons() {
    const virtualTourBtns = document.querySelectorAll('[data-action="startTour"], .virtual-tour-btn, .tour-btn');
    
    virtualTourBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Virtual tour button clicked');
            
            // Determine tour type based on context
            const tourType = btn.getAttribute('data-tour-type') || 'general';
            this.startVirtualTour(tourType);
        });
    });
    
    // Facility-specific tour buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('facility-tour-btn')) {
            const facilityType = e.target.getAttribute('data-facility');
            this.startVirtualTour(facilityType || 'general');
        }
    });
}

initializeVirtualTour() {
    console.log('Initializing virtual tour system...');
    
    // Virtual tour data for each facility
    this.virtualTourData = {
        general: {
            title: 'Elite Adventure Hub - Complete Tour',
            scenes: [
                {
                    id: 'entrance',
                    title: 'Main Entrance',
                    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Welcome to Elite Adventure Hub - Your gateway to future entertainment',
                    hotspots: [
                        { x: 75, y: 30, target: 'lobby', title: 'Enter Main Lobby' }
                    ]
                },
                {
                    id: 'lobby',
                    title: 'Main Lobby',
                    image: 'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Modern reception area with holographic displays',
                    hotspots: [
                        { x: 20, y: 50, target: 'vr-area', title: 'VR Gaming Arena' },
                        { x: 80, y: 50, target: 'golf-area', title: 'Mini Golf Course' },
                        { x: 50, y: 20, target: 'esports-area', title: 'Esports Lounge' }
                    ]
                },
                {
                    id: 'vr-area',
                    title: 'VR Gaming Arena',
                    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Immersive VR experiences with 8K headsets and haptic feedback',
                    hotspots: [
                        { x: 10, y: 10, target: 'lobby', title: 'Back to Lobby' }
                    ]
                },
                {
                    id: 'golf-area',
                    title: 'Futuristic Mini Golf',
                    image: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: '18-hole course with LED lighting and interactive obstacles',
                    hotspots: [
                        { x: 10, y: 10, target: 'lobby', title: 'Back to Lobby' }
                    ]
                },
                {
                    id: 'esports-area',
                    title: 'Esports Gaming Lounge',
                    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Professional gaming rigs with 4K displays',
                    hotspots: [
                        { x: 10, y: 10, target: 'lobby', title: 'Back to Lobby' }
                    ]
                }
            ]
        },
        vr: {
            title: 'VR Gaming Arena Tour',
            scenes: [
                {
                    id: 'vr-entrance',
                    title: 'VR Arena Entrance',
                    image: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Enter the world of virtual reality gaming'
                },
                {
                    id: 'vr-pods',
                    title: 'VR Gaming Pods',
                    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Individual VR pods with haptic feedback systems'
                }
            ]
        },
        golf: {
            title: 'Mini Golf Course Tour',
            scenes: [
                {
                    id: 'golf-start',
                    title: 'Course Starting Point',
                    image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cec4540?w=1200&h=600&fit=crop&crop=center&q=80',
                    description: 'Begin your futuristic mini golf adventure'
                }
            ]
        }
    };
    
    this.initializeTourButtons();
}

startVirtualTour(tourType = 'general') {
    console.log('Starting virtual tour:', tourType);
    
    const tourData = this.virtualTourData[tourType] || this.virtualTourData.general;
    this.currentTour = tourData;
    this.currentScene = 0;
    
    this.createTourModal();
    this.showTourScene(0);
    this.showNotification('Virtual tour started! Navigate using hotspots', 'success');
}

createTourModal() {
    
    const existingModal = document.getElementById('virtual-tour-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'virtual-tour-modal';
    modal.className = 'tour-modal';
    modal.innerHTML = `
        <div class="tour-overlay"></div>
        <div class="tour-container">
            <div class="tour-header">
                <h2 id="tour-title">${this.currentTour.title}</h2>
                <button class="tour-close">&times;</button>
            </div>
            <div class="tour-content">
                <div class="tour-scene">
                    <img id="tour-image" src="" alt="Virtual Tour" />
                    <div class="tour-hotspots" id="tour-hotspots"></div>
                </div>
                <div class="tour-info">
                    <h3 id="scene-title">Scene Title</h3>
                    <p id="scene-description">Scene description</p>
                    <div class="tour-navigation">
                        <button id="prev-scene" class="nav-btn">← Previous</button>
                        <span id="scene-counter">1 / 5</span>
                        <button id="next-scene" class="nav-btn">Next →</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelector('.tour-close').addEventListener('click', () => this.closeTour());
    modal.querySelector('.tour-overlay').addEventListener('click', () => this.closeTour());
    modal.querySelector('#prev-scene').addEventListener('click', () => this.previousScene());
    modal.querySelector('#next-scene').addEventListener('click', () => this.nextScene());
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }, 100);
}

showTourScene(sceneIndex) {
  const scene = this.currentTour.scenes[sceneIndex];
  if (!scene) return;

  // If the scene has a 'panoramaUrl' use iframe, else use normal image
  const panoramaEl = document.getElementById('tour-panorama-frame');
  const imageEl = document.getElementById('tour-image');
  
  if (scene.panoramaUrl) {
    imageEl.style.display = "none";
    if (!panoramaEl) {
      // Create the iframe if does not exist
      let tourScene = document.querySelector('.tour-scene');
      let iframe = document.createElement("iframe");
      iframe.id = "tour-panorama-frame";
      iframe.width = "100%";
      iframe.height = "400px";
      iframe.allowFullscreen = true;
      tourScene.appendChild(iframe);
      iframe.src = scene.panoramaUrl;
    } else {
      panoramaEl.src = scene.panoramaUrl;
      panoramaEl.style.display = "block";
    }
  } else {
    if (panoramaEl) panoramaEl.style.display = "none";
    imageEl.style.display = "block";
    imageEl.src = scene.image;
  }

  document.getElementById('scene-title').textContent = scene.title;
  document.getElementById('scene-description').textContent = scene.description;
  document.getElementById('scene-counter').textContent = `${sceneIndex + 1} / ${this.currentTour.scenes.length}`;
    
    // Clear and add hotspots
    const hotspotsContainer = document.getElementById('tour-hotspots');
    hotspotsContainer.innerHTML = '';
    
    if (scene.hotspots) {
        scene.hotspots.forEach(hotspot => {
            const hotspotEl = document.createElement('div');
            hotspotEl.className = 'tour-hotspot';
            hotspotEl.style.left = hotspot.x + '%';
            hotspotEl.style.top = hotspot.y + '%';
            hotspotEl.title = hotspot.title;
            hotspotEl.innerHTML = '<div class="hotspot-pulse"></div>';
            
            hotspotEl.addEventListener('click', () => {
                const targetIndex = this.currentTour.scenes.findIndex(s => s.id === hotspot.target);
                if (targetIndex !== -1) {
                    this.currentScene = targetIndex;
                    this.showTourScene(targetIndex);
                }
            });
            
            hotspotsContainer.appendChild(hotspotEl);
        });
    }
}

nextScene() {
    if (this.currentScene < this.currentTour.scenes.length - 1) {
        this.currentScene++;
        this.showTourScene(this.currentScene);
    }
}

previousScene() {
    if (this.currentScene > 0) {
        this.currentScene--;
        this.showTourScene(this.currentScene);
    }
}

closeTour() {
    const modal = document.getElementById('virtual-tour-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Elite Adventure Hub...');
    window.eliteAdventureHub = new EliteAdventureHub();
});

// Error Handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});


window.EliteAdventureHub = EliteAdventureHub;
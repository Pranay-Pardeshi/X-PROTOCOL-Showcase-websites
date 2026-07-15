/* -------------------------------------------------------------
   K R O N O S  —  I N T E R A C T I V E  E N G I N E
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize All Modules
    initCustomCursor();
    initParticleCanvas();
    initScrollTracker();
    initNavbarScroll();
    initMobileMenu();
    initScrollAnimations();
    initStatsCounter();
    initHeroTilt();
    initContrastSlider();
    initGalleryFilter();
    initSandboxTabs();
    initGlassCustomizer();
    initValuationEngine();
    initThemeSelector(); // New Dynamic Theme Curation Selector
    initContactForm();
    initLightbox();
});

/* -------------------------------------------------------------
   1. CUSTOM CURSOR
   ------------------------------------------------------------- */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const dot = document.getElementById('customCursorDot');
    
    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    // Follow mouse coordinates
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor movement (Lag/Lerp effect)
    function animateCursor() {
        // Lerp for outer circle (slow follow)
        cursorX += (mouseX - cursorX) * 0.12;
        cursorY += (mouseY - cursorY) * 0.12;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        // Lerp for inner dot (faster follow)
        dotX += (mouseX - dotX) * 0.25;
        dotY += (mouseY - dotY) * 0.25;
        dot.style.left = `${dotX}px`;
        dot.style.top = `${dotY}px`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover states for interactive elements
    function updateHoverables() {
        const hoverables = document.querySelectorAll('a, button, input, textarea, select, .tilt-card, .portfolio-item, .filter-btn, .tint-btn, .range-slider, .contrast-preview-box, .tab-btn, .theme-opt-dot');
        hoverables.forEach(el => {
            // Remove first to avoid duplicate bindings
            el.removeEventListener('mouseenter', addHoverClass);
            el.removeEventListener('mouseleave', removeHoverClass);
            el.addEventListener('mouseenter', addHoverClass);
            el.addEventListener('mouseleave', removeHoverClass);
        });
    }

    function addHoverClass() { cursor.classList.add('hover'); }
    function removeHoverClass() { cursor.classList.remove('hover'); }
    
    updateHoverables();
    
    // Re-run hover binds if dynamic elements are added
    window.addEventListener('updateHoverBinds', updateHoverables);

    // Hide default cursor on mouse out of window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        dot.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        dot.style.opacity = '1';
    });
}

/* -------------------------------------------------------------
   2. BACKGROUND PARTICLE CANVAS
   ------------------------------------------------------------- */
function initParticleCanvas() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 60;

    // Handle Resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Blueprint
    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Boundary wrap around
            if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
            if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Populate Particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    // Connect near particles with faint lines
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 100) {
                    const alpha = (1 - dist / 100) * 0.08;
                    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Render loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        drawLines();
        requestAnimationFrame(animate);
    }
    animate();
}

/* -------------------------------------------------------------
   3. SCROLL PROGRESS TRACKER
   ------------------------------------------------------------- */
function initScrollTracker() {
    const progress = document.getElementById('scrollProgress');
    if (!progress) return;

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight <= 0) return;
        const percentage = (window.scrollY / totalHeight) * 100;
        progress.style.width = `${percentage}%`;
    });
}

/* -------------------------------------------------------------
   4. STICKY NAVBAR SCROLL CLASS
   ------------------------------------------------------------- */
function initNavbarScroll() {
    const nav = document.querySelector('.glass-nav');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!nav) return;

    window.addEventListener('scroll', () => {
        // Sticky transition class
        if (window.scrollY > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }

        // Active link highlight based on scroll position
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

/* -------------------------------------------------------------
   5. MOBILE MENU DRAWER
   ------------------------------------------------------------- */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (!menuToggle || !mobileMenu) return;

    function toggleMenu() {
        const isActive = mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        document.body.style.overflow = isActive ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* -------------------------------------------------------------
   6. SCROLL ENTRY REVEAL ANIMATIONS
   ------------------------------------------------------------- */
function initScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    
    if (reveals.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(el => revealObserver.observe(el));
}

/* -------------------------------------------------------------
   7. NUMERICAL ROLLUP STAT COUNTERS
   ------------------------------------------------------------- */
function initStatsCounter() {
    const statCards = document.querySelectorAll('.bento-stat');
    
    if (statCards.length === 0) return;

    const countOptions = {
        root: null,
        threshold: 0.5
    };

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberEl = entry.target.querySelector('.stat-number');
                const target = parseInt(numberEl.getAttribute('data-target'), 10);
                let current = 0;
                const duration = 1500; // ms
                const stepTime = 15; // ms
                const increment = target / (duration / stepTime);

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        numberEl.textContent = target.toLocaleString();
                        clearInterval(counter);
                    } else {
                        numberEl.textContent = Math.floor(current).toLocaleString();
                    }
                }, stepTime);

                observer.unobserve(entry.target);
            }
        });
    }, countOptions);

    statCards.forEach(card => countObserver.observe(card));
}

/* -------------------------------------------------------------
   8. HERO CARD PERSPECTIVE 3D TILT
   ------------------------------------------------------------- */
function initHeroTilt() {
    const card = document.getElementById('heroTiltCard');
    const img = document.getElementById('heroParallaxImg');
    
    if (!card) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        // Calculate relative coordinates (from -0.5 to +0.5)
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        // Rotation limit coefficients
        const maxRotation = 12; // Degrees
        
        // Apply rotation transforms
        card.style.transform = `rotateY(${x * maxRotation}deg) rotateX(${-y * maxRotation}deg)`;
        
        // Parallax image shifting in opposite direction
        if (img) {
            img.style.transform = `scale(1.1) translate(${x * -15}px, ${y * -15}px)`;
        }
    });

    // Reset layout smoothing on mouse leave
    card.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        
        if (img) {
            img.style.transform = `scale(1) translate(0px, 0px)`;
            img.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        }
    });

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
        if (img) {
            img.style.transition = 'none';
        }
    });
}

/* -------------------------------------------------------------
   9. INTERACTIVE CONTRAST SLIDER
   ------------------------------------------------------------- */
function initContrastSlider() {
    const previewBox = document.querySelector('.contrast-preview-box');
    
    if (!previewBox) return;

    let isDragging = false;

    function updateSplit(clientX) {
        const rect = previewBox.getBoundingClientRect();
        const x = clientX - rect.left;
        let percentage = (x / rect.width) * 100;
        
        // Keep within boundaries
        percentage = Math.max(0, Math.min(100, percentage));
        
        previewBox.style.setProperty('--contrast-split', `${percentage}%`);
    }

    // Touch events compatibility
    previewBox.addEventListener('mousedown', (e) => {
        isDragging = true;
        updateSplit(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSplit(e.clientX);
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // Mobile Support
    previewBox.addEventListener('touchstart', (e) => {
        isDragging = true;
        updateSplit(e.touches[0].clientX);
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSplit(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => {
        isDragging = false;
    });
}

/* -------------------------------------------------------------
   10. PORTFOLIO SHOWCASE GALLERY FILTER
   ------------------------------------------------------------- */
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterButtons.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update Active button state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                // Read item category
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400);
                }
            });
        });
    });
}

/* -------------------------------------------------------------
   11. DOUBLE-TABBED CONTROL PANEL SWITCHER
   ------------------------------------------------------------- */
function initSandboxTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const previewPanels = document.querySelectorAll('.preview-content-panel');
    const panelHeader = document.getElementById('previewPanelHeader');

    if (tabButtons.length === 0) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');

            // Toggle active buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle active input panel
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetId) {
                    panel.classList.add('active');
                }
            });

            // Toggle active preview outputs
            previewPanels.forEach(pPanel => {
                pPanel.classList.remove('active');
            });

            if (targetId === 'tab-valuation') {
                document.getElementById('content-valuation').classList.add('active');
                if (panelHeader) panelHeader.textContent = 'Valuation Render';
            } else if (targetId === 'tab-glassmorphism') {
                document.getElementById('content-glassmorphism').classList.add('active');
                if (panelHeader) panelHeader.textContent = 'Shader Render';
            }
        });
    });
}

/* -------------------------------------------------------------
   12. REAL-TIME GLASSMORPHISM CUSTOMIZER
   ------------------------------------------------------------- */
function initGlassCustomizer() {
    const blurRange = document.getElementById('blurRange');
    const opacityRange = document.getElementById('opacityRange');
    const borderRange = document.getElementById('borderRange');
    
    const blurVal = document.getElementById('blurVal');
    const opacityVal = document.getElementById('opacityVal');
    const borderVal = document.getElementById('borderVal');
    
    const glassCard = document.getElementById('glassPreviewCard');
    const tintBtns = document.querySelectorAll('.tint-btn');
    const cssOutput = document.getElementById('cssCodeOutput');
    const btnCopy = document.getElementById('btnCopyCode');

    if (!glassCard || !blurRange) return;

    let currentTint = 'white'; // white or black

    function updatePreview() {
        const blur = blurRange.value;
        const opacity = opacityRange.value / 100;
        const border = borderRange.value / 100;

        // Update indicators
        blurVal.textContent = `${blur}px`;
        opacityVal.textContent = opacity.toFixed(2);
        borderVal.textContent = border.toFixed(2);

        // Apply colors depending on active tint
        let bgRgba, borderRgba;
        if (currentTint === 'white') {
            bgRgba = `rgba(255, 255, 255, ${opacity})`;
            borderRgba = `rgba(255, 255, 255, ${border})`;
        } else {
            bgRgba = `rgba(10, 10, 10, ${opacity})`;
            borderRgba = `rgba(255, 255, 255, ${border / 1.5})`; // darken borders for dark tint
        }

        // Apply style rules
        glassCard.style.background = bgRgba;
        glassCard.style.backdropFilter = `blur(${blur}px)`;
        glassCard.style.webkitBackdropFilter = `blur(${blur}px)`;
        glassCard.style.borderColor = borderRgba;

        // Generate Code Snippet text
        const codeText = `background: ${bgRgba};
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: 1px solid ${borderRgba};
box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);`;

        if (cssOutput) cssOutput.textContent = codeText;
    }

    // Attach slider inputs
    [blurRange, opacityRange, borderRange].forEach(slider => {
        if (slider) slider.addEventListener('input', updatePreview);
    });

    // Attach tint selector buttons
    tintBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tintBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTint = btn.getAttribute('data-tint');
            updatePreview();
        });
    });

    // Code clipboard copy
    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            const textToCopy = cssOutput.textContent.trim();
            navigator.clipboard.writeText(textToCopy).then(() => {
                const copyTextSpan = btnCopy.querySelector('.copy-text');
                copyTextSpan.textContent = 'Copied!';
                btnCopy.style.color = '#34c759'; // Success green indicator

                setTimeout(() => {
                    copyTextSpan.textContent = 'Copy';
                    btnCopy.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    // Initial update trigger
    updatePreview();
}

/* -------------------------------------------------------------
   13. ESTATE VALUATION ENGINE
   ------------------------------------------------------------- */
function initValuationEngine() {
    const areaRange = document.getElementById('areaRange');
    const locationRange = document.getElementById('locationRange');
    const specRange = document.getElementById('specRange');
    
    const areaVal = document.getElementById('areaVal');
    const locationVal = document.getElementById('locationVal');
    const specVal = document.getElementById('specVal');
    
    const valuationNumber = document.getElementById('valuationAmount');

    if (!areaRange || !valuationNumber) return;

    let currentEstimate = 0;
    let tickerInterval = null;

    // Multipliers dictionaries
    const locationLabels = {
        1: "Zurich Gold Coast",
        2: "Geneva Lakeside",
        3: "Alpine Heights"
    };

    const locationMultipliers = {
        1: 1.75,
        2: 1.45,
        3: 1.15
    };

    const specLabels = {
        1: "Minimalist Raw Concrete",
        2: "Signature Brutalist",
        3: "Glass Pavilion Grade"
    };

    const specMultipliers = {
        1: 1.0,
        2: 1.3,
        3: 1.6
    };

    function updateValuation() {
        const area = parseInt(areaRange.value, 10);
        const locationTier = parseInt(locationRange.value, 10);
        const specTier = parseInt(specRange.value, 10);

        // Update UI Labels
        areaVal.textContent = `${area} Sqm`;
        locationVal.textContent = locationLabels[locationTier];
        specVal.textContent = specLabels[specTier];

        // Valuation Formula: Base price of 18,500 CHF per sqm * multipliers
        const basePrice = 18500;
        const targetValuation = Math.floor(area * basePrice * locationMultipliers[locationTier] * specMultipliers[specTier]);

        // Fluid Price Ticker Rolling (Lerp or smooth counter)
        animateValue(valuationNumber, currentEstimate, targetValuation, 400);
        currentEstimate = targetValuation;
    }

    // Smooth value shifting animation helper
    function animateValue(element, start, end, duration) {
        if (start === end) return;
        const range = end - start;
        let current = start;
        const increment = end > start ? Math.ceil(range / 15) : Math.floor(range / 15);
        const stepTime = Math.abs(Math.floor(duration / 15));
        
        clearInterval(tickerInterval);
        
        tickerInterval = setInterval(() => {
            current += increment;
            
            // Boundary checks
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end.toLocaleString('de-CH');
                clearInterval(tickerInterval);
            } else {
                element.textContent = Math.floor(current).toLocaleString('de-CH');
            }
        }, stepTime);
    }

    // Slider inputs listeners
    [areaRange, locationRange, specRange].forEach(slider => {
        slider.addEventListener('input', updateValuation);
    });

    // Trigger initial calculation
    updateValuation();
}

/* -------------------------------------------------------------
   14. DYNAMIC THEME SELECTOR ENGINE (Injected dynamically)
   ------------------------------------------------------------- */
function initThemeSelector() {
    // Define the theme presets
    const themes = [
        { id: 'default', name: 'Monochrome', tooltip: 'Classic Monochrome' },
        { id: 'sand', name: 'Sand Concrete', tooltip: 'Brutalist Sand Concrete' },
        { id: 'forest', name: 'Nordic Sage', tooltip: 'Deep Forest & Sage' },
        { id: 'midnight', name: 'Midnight Ice', tooltip: 'Midnight Blue & Silver' },
        { id: 'rust', name: 'Ember Rust', tooltip: 'Ember Terracotta' }
    ];

    // Build Switcher Widget dynamically to avoid changing index.html
    const widget = document.createElement('div');
    widget.className = 'theme-selector-widget';

    const labelBtn = document.createElement('button');
    labelBtn.className = 'theme-label-btn';
    labelBtn.innerHTML = `
        <span class="theme-indicator-swatch"></span>
        <span>Theme</span>
    `;

    const optionsPanel = document.createElement('div');
    optionsPanel.className = 'theme-options-panel';

    // Current stored preference
    const storedTheme = localStorage.getItem('kronos-theme') || 'default';
    if (storedTheme !== 'default') {
        document.body.className = `theme-${storedTheme}`;
    }

    // Generate Swatches
    themes.forEach(theme => {
        const dot = document.createElement('div');
        dot.className = `theme-opt-dot theme-dot-${theme.id}`;
        if (theme.id === storedTheme) {
            dot.classList.add('active');
        }

        dot.innerHTML = `<span class="theme-tooltip">${theme.tooltip}</span>`;

        dot.addEventListener('click', () => {
            // Remove previous active configurations
            document.querySelectorAll('.theme-opt-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            // Reset body class
            document.body.className = '';
            
            // Set new configuration class
            if (theme.id !== 'default') {
                document.body.className = `theme-${theme.id}`;
            }

            // Save preference
            localStorage.setItem('kronos-theme', theme.id);
        });

        optionsPanel.appendChild(dot);
    });

    widget.appendChild(labelBtn);
    widget.appendChild(optionsPanel);
    document.body.appendChild(widget);

    // Alert custom cursor about new hoverable dots
    window.dispatchEvent(new Event('updateHoverBinds'));
}

/* -------------------------------------------------------------
   15. CONTACT FORM AND SUBMIT CALLBACKS
   ------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const interest = document.getElementById('contactInterest').value;
        const message = document.getElementById('contactMessage').value.trim();
        
        feedback.className = 'form-feedback';
        
        if (!name || !email || !message || !interest) {
            feedback.textContent = 'Please fill out all fields.';
            feedback.classList.add('error');
            return;
        }

        // Mock submission loading shimmer
        const submitBtn = form.querySelector('.btn-submit');
        const submitText = submitBtn.querySelector('.submit-text');
        
        submitBtn.disabled = true;
        submitText.textContent = 'Transmitting Brokerage Handshake...';
        
        // Simulating secure network request delay
        setTimeout(() => {
            feedback.textContent = `Transmission secure. Principal Marc Kronos has received your callback request.`;
            feedback.classList.add('success');
            
            // Clear inputs
            form.reset();
            
            submitBtn.disabled = false;
            submitText.textContent = 'Request Private Callback';
        }, 1800);
    });
}

/* -------------------------------------------------------------
   16. LIGHTBOX GALLERY DETAIL VIEW
   ------------------------------------------------------------- */
function initLightbox() {
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');
    const zoomButtons = document.querySelectorAll('.btn-zoom');

    if (!lightbox || !lightboxImg || !closeBtn) return;

    zoomButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent trigger page redirects
            
            // Locate corresponding img inside portfolio-item card
            const portfolioItem = btn.closest('.portfolio-item');
            const sourceImg = portfolioItem.querySelector('.portfolio-img');
            
            if (sourceImg) {
                lightboxImg.src = sourceImg.src;
                lightboxImg.alt = sourceImg.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock background scroll
            }
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 500); // clear src after animation finishes
    }

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
            closeLightbox();
        }
    });

    // Escape Key Support
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

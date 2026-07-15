/* -------------------------------------------------------------
   L U M I N A  —  I N T E R A C T I V E  E N G I N E
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Core Modules
    initScrollTracker();
    initNavbarScroll();
    initMobileMenu();
    initScrollAnimations();
    initStatsCounter();
    initComparisonSlider(); // Before/After drag comparison slider
    initProtocolTabs();     // Protocol tab toggles
    initFaqAccordion();    // FAQ Accordion toggles
    initEstimatorCalculator();
    initThemeSelector(); 
    initContactForm();
});

/* -------------------------------------------------------------
   1. SCROLL PROGRESS TRACKER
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
   2. STICKY NAVBAR SCROLL CLASS
   ------------------------------------------------------------- */
function initNavbarScroll() {
    const nav = document.querySelector('.editorial-nav');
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
   3. MOBILE MENU DRAWER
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
   4. SCROLL ENTRY REVEAL ANIMATIONS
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
   5. NUMERICAL ROLLUP STAT COUNTERS
   ------------------------------------------------------------- */
function initStatsCounter() {
    const credItems = document.querySelectorAll('.cred-item');
    
    if (credItems.length === 0) return;

    const countOptions = {
        root: null,
        threshold: 0.5
    };

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberEl = entry.target.querySelector('.cred-num');
                const rawText = numberEl.textContent;
                const isPercentage = rawText.includes('%');
                const isPrice = rawText.includes('$');
                
                // Parse integer from string
                const target = parseInt(rawText.replace(/[^0-9]/g, ''), 10);
                
                let current = 0;
                const duration = 1200; // ms
                const stepTime = 20; // ms
                const increment = target / (duration / stepTime);

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        if (isPercentage) {
                            numberEl.textContent = `${target}%`;
                        } else if (isPrice) {
                            numberEl.textContent = `$${target}M`;
                        } else {
                            numberEl.textContent = target;
                        }
                        clearInterval(counter);
                    } else {
                        const val = Math.floor(current);
                        if (isPercentage) {
                            numberEl.textContent = `${val}%`;
                        } else if (isPrice) {
                            numberEl.textContent = `$${val}M`;
                        } else {
                            numberEl.textContent = val;
                        }
                    }
                }, stepTime);

                observer.unobserve(entry.target);
            }
        });
    }, countOptions);

    credItems.forEach(item => countObserver.observe(item));
}

/* -------------------------------------------------------------
   6. BEFORE & AFTER TRANSFORMATION COMPARISON SLIDER
   ------------------------------------------------------------- */
function initComparisonSlider() {
    const container = document.querySelector('.comparison-slider-container');
    
    if (!container) return;

    let isDragging = false;

    function updateSplit(clientX) {
        const rect = container.getBoundingClientRect();
        const x = clientX - rect.left;
        let percentage = (x / rect.width) * 100;

        // Constraint check boundaries
        percentage = Math.max(0, Math.min(100, percentage));
        
        container.style.setProperty('--slider-split', `${percentage}%`);
    }

    // Event hooks mouse
    container.addEventListener('mousedown', (e) => {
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

    // Touch events for mobile support
    container.addEventListener('touchstart', (e) => {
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
   7. DETAIL CURATION PROTOCOL TABS
   ------------------------------------------------------------- */
function initProtocolTabs() {
    const tabButtons = document.querySelectorAll('.protocol-tab-btn');
    const panels = document.querySelectorAll('.protocol-panel');

    if (tabButtons.length === 0) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            // Toggle active tabs buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle active panels
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetId) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

/* -------------------------------------------------------------
   8. FAQ ACCORDION COLLAPSE SYSTEM
   ------------------------------------------------------------- */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const panel = item.querySelector('.faq-panel');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close other active FAQs first (Accordion behavior)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-panel').style.maxHeight = null;
            });

            // Toggle selected FAQ height transitions
            if (!isActive) {
                item.classList.add('active');
                panel.style.maxHeight = panel.scrollHeight + "px";
            } else {
                item.classList.remove('active');
                panel.style.maxHeight = null;
            }
        });
    });
}

/* -------------------------------------------------------------
   9. PREMIUM ESTIMATOR CALCULATOR
   ------------------------------------------------------------- */
function initEstimatorCalculator() {
    const roomsSlider = document.getElementById('roomsRange');
    const bathsSlider = document.getElementById('bathsRange');
    
    const roomsVal = document.getElementById('roomsVal');
    const bathsVal = document.getElementById('bathsVal');
    
    const freqBtns = document.querySelectorAll('.freq-btn');
    const addonToggles = document.querySelectorAll('.toggle-switch');
    
    const estimateAmount = document.getElementById('estimateAmount');
    const estDuration = document.getElementById('estimatedDuration');
    const crewSize = document.getElementById('crewSize');

    if (!roomsSlider || !estimateAmount) return;

    let currentCost = 0;
    let tickerInterval = null;
    let serviceFactor = 1.0; // Weekly factor defaults

    // Calculation updates
    function updateEstimate() {
        const rooms = parseInt(roomsSlider.value, 10);
        const baths = parseFloat(bathsSlider.value);
        
        // Update Labels text
        roomsVal.textContent = `${rooms} ${rooms === 1 ? 'Bedroom' : 'Bedrooms'}`;
        bathsVal.textContent = `${baths} ${baths === 1 ? 'Bath' : 'Baths'}`;

        // Base Fee formula variables
        const baseCost = 80; // $80 base
        const roomRate = 35; // $35 per bed
        const bathRate = 25; // $25 per bath

        const subtotal = baseCost + (rooms * roomRate) + (baths * bathRate);
        let total = subtotal * serviceFactor;

        // Calculate Addons
        let addonCost = 0;
        let addonCount = 0;
        addonToggles.forEach(toggle => {
            if (toggle.classList.contains('active')) {
                addonCost += parseInt(toggle.getAttribute('data-cost'), 10);
                addonCount++;
            }
        });

        total += addonCost;

        // Calculate hours duration: 1.5h base + 0.5h per bed + 0.75h per bath + 0.5h per addon
        const duration = 1.5 + (rooms * 0.5) + (baths * 0.75) + (addonCount * 0.5);

        // Calculate crew size recommendation
        let recommendedCrew = 1;
        if (duration >= 5.5) {
            recommendedCrew = 3;
        } else if (duration >= 3.5) {
            recommendedCrew = 2;
        }

        // Update output text
        estDuration.textContent = `${duration.toFixed(1)} ${duration === 1 ? 'Hour' : 'Hours'}`;
        crewSize.textContent = `${recommendedCrew} ${recommendedCrew === 1 ? 'Specialist' : 'Specialists'}`;

        // Rolling ticker price animations
        animatePrice(estimateAmount, currentCost, total, 300);
        currentCost = total;
    }

    // Ticker price increment math
    function animatePrice(element, start, end, duration) {
        if (start === end) return;
        const range = end - start;
        let current = start;
        const increment = range / 12;
        const stepTime = Math.abs(Math.floor(duration / 12));

        clearInterval(tickerInterval);

        tickerInterval = setInterval(() => {
            current += increment;

            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end.toFixed(2);
                clearInterval(tickerInterval);
            } else {
                element.textContent = current.toFixed(2);
            }
        }, stepTime);
    }

    // Add Range sliders listeners
    [roomsSlider, bathsSlider].forEach(slider => {
        slider.addEventListener('input', updateEstimate);
    });

    // Add service level frequency toggle clicks
    freqBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            freqBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            serviceFactor = parseFloat(btn.getAttribute('data-factor'));
            updateEstimate();
        });
    });

    // Add addon toggle clicks
    addonToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            updateEstimate();
        });
    });

    // Initial Trigger
    updateEstimate();
}

/* -------------------------------------------------------------
   10. DYNAMIC THEME SELECTOR ENGINE (Quiet Luxury Color Curation)
   ------------------------------------------------------------- */
function initThemeSelector() {
    // Define the theme presets
    const themes = [
        { id: 'default', name: 'Sage Botanical', tooltip: 'Muted Sage Green' },
        { id: 'sand', name: 'Ochre Sand', tooltip: 'Earthy Ochre Sand' },
        { id: 'midnight', name: 'Mineral Blue', tooltip: 'Mineral Slate Blue' },
        { id: 'rust', name: 'Rose Sand', tooltip: 'Dusty Rose Sand' },
        { id: 'charcoal', name: 'Solid Charcoal', tooltip: 'Minimalist Charcoal' }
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
    const storedTheme = localStorage.getItem('lumina-theme') || 'default';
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
            localStorage.setItem('lumina-theme', theme.id);
        });

        optionsPanel.appendChild(dot);
    });

    widget.appendChild(labelBtn);
    widget.appendChild(optionsPanel);
    document.body.appendChild(widget);
}

/* -------------------------------------------------------------
   11. AUDIT CONSULTATION FORM SUBMISSION
   ------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const frequency = document.getElementById('serviceFrequency').value;
        const message = document.getElementById('contactMessage').value.trim();

        feedback.className = 'form-feedback';

        if (!name || !email || !message || !frequency) {
            feedback.textContent = 'Please provide all details for secure auditing.';
            feedback.classList.add('error');
            return;
        }

        const submitBtn = form.querySelector('.btn-submit');
        const submitText = submitBtn.querySelector('.submit-text');

        submitBtn.disabled = true;
        submitText.textContent = 'Registering Residence Audits...';

        // Mock security validation handshake delay
        setTimeout(() => {
            feedback.textContent = 'Secure registration complete. Elena Ross from our Concierge desk will call shortly.';
            feedback.classList.add('success');

            // Reset inputs
            form.reset();

            submitBtn.disabled = false;
            submitText.textContent = 'Request Estate Audit';
        }, 2000);
    });
}

// ALAB Professional Website - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ALAB Professional Website loaded');
    
    // Load all sections into the app container
    loadAllSections();
    
    // Initialize after content is loaded
    setTimeout(() => {
        initializeInteractions();
    }, 100);
});

// Function to load all HTML sections
function loadAllSections() {
    const appContainer = document.getElementById('app-container');
    
    const htmlContent = `
        <!-- ALAB Header with Mega Menu -->
        <header class="site-header" id="header">
            <div class="container header-container">
                <div class="logo-container">
                    <a href="https://www.alabenergiesysteme.de/" target="_blank">
                        <img src="https://static.wixstatic.com/media/cac2b9_62e2dd76694e43c3810467fa4e633c6c~mv2.png" alt="ALAB Logo">
                    </a>
                </div>
                
                <nav class="main-navigation">
                    <ul>
                        <li class="has-megamenu">
                            <a href="#">Photovoltaik-Systeme</a>
                            <div class="mega-menu">
                                ${createMegaMenuItem('Gewerbe', 'building', 'https://static.wixstatic.com/media/cac2b9_493bb2e306024e85848ba5ab5a484e4a~mv2.jpeg', 'Effiziente Solaranlagen für Unternehmen', 'https://www.alabenergiesysteme.de/gewerbliche-l%C3%B6sungen')}
                                ${createMegaMenuItem('Privat', 'home', 'https://static.wixstatic.com/media/cac2b9_f3dd33c675904fe68c45c728fa9df2dc~mv2.jpeg', 'Ihr Weg zur Unabhängigkeit', 'https://www.alabenergiesysteme.de/privatehaushalte')}
                                ${createMegaMenuItem('Freiflächen', 'solar-panel', 'https://static.wixstatic.com/media/cac2b9_e895fac57c534346aa59c9bffb9f0513~mv2.jpeg', 'Großprojekte mit maximalen Erträgen', 'https://www.alabenergiesysteme.de/freifl%C3%A4chen')}
                            </div>
                        </li>
                        <li class="has-megamenu">
                            <a href="#">Service & Wartung</a>
                            <div class="mega-menu">
                                ${createMegaMenuItem('Montage', 'tools', 'https://static.wixstatic.com/media/cac2b9_2a11ddecdc084f738eed4bb2225e907d~mv2.jpeg', 'Fachgerechte Installation', 'https://www.alabenergiesysteme.de/montage')}
                                ${createMegaMenuItem('Service', 'box', 'https://static.wixstatic.com/media/cac2b9_abf62d84161a461b9f4ad63dda96fe79~mv2.jpeg', 'Rundum-Sorglos-Pakete', 'https://www.alabenergiesysteme.de/services')}
                                ${createMegaMenuItem('Wartung', 'wrench', 'https://static.wixstatic.com/media/cac2b9_e34f302a6aef43e78346330231afc159~mv2.jpeg', 'Leistung sichern', 'https://www.alabenergiesysteme.de/wartung')}
                                ${createMegaMenuItem('Monitoring', 'chart-line', 'https://static.wixstatic.com/media/cac2b9_e7e16d55c83c449987545f0e031c055b~mv2.jpeg', 'Performance im Blick', 'https://www.alabenergiesysteme.de/monitoring')}
                            </div>
                        </li>
                        <li><a href="https://www.alabenergiesysteme.de/kontakt" target="_blank">Kontakt</a></li>
                    </ul>
                </nav>
                
                <div class="header-actions">
                    <a href="https://www.alabenergiesysteme.de/angeboteinholen" class="cta-header-3d" target="_blank">
                        <span>Angebot einholen</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Hero Section with 3D Carousel -->
        <section id="hero" class="hero-carousel-section">
            <div class="hero-bg">
                <div class="hero-gradient"></div>
                <div class="particles-container">
                    <div class="particle particle-1"></div>
                    <div class="particle particle-2"></div>
                    <div class="particle particle-3"></div>
                    <div class="particle particle-4"></div>
                    <div class="particle particle-5"></div>
                </div>
            </div>
            
            <div class="swiper hero-swiper">
                <div class="swiper-wrapper">
                    ${createHeroSlide('B2B LÖSUNGEN', 'Photovoltaik-Energielösungen', 'für Unternehmen', 'Maßgeschneiderte Systeme senken Betriebskosten und verbessern die CO₂-Bilanz.', 'https://www.alabenergiesysteme.de/gewerbliche-l%C3%B6sungen', ['Kostensenkung', 'CO₂-Reduktion', 'Planungssicherheit'], 'building')}
                    ${createHeroSlide('PRIVAT', 'Photovoltaik-Energielösungen', 'für Privathaushalte', 'Weniger Stromkosten, mehr Unabhängigkeit – mit Speicher & Wallbox.', 'https://www.alabenergiesysteme.de/privatehaushalte', ['Stromkosten senken', 'Unabhängigkeit', 'Speicher & Wallbox'], 'home')}
                    ${createHeroSlide('FREIFLÄCHEN', 'Photovoltaik-Freiflächenanlagen', 'für Gewerbe & Investoren', 'Hohe Erträge auf Arealen – rentabel und langlebig umgesetzt.', 'https://www.alabenergiesysteme.de/freifl%C3%A4chen', ['Hohe Erträge', 'Regelkonform', 'Langlebigkeit'], 'solar-panel')}
                    ${createHeroSlide('SERVICE', 'Modulare Servicepakete', 'Wartung, Reinigung & Monitoring', 'Alles für optimale Anlagenleistung – einzeln oder im Paket.', 'https://www.alabenergiesysteme.de/services', ['Wartung', 'Reinigung', 'Monitoring'], 'tools')}
                </div>
                
                <div class="swiper-button-prev"><i class="fas fa-chevron-left"></i></div>
                <div class="swiper-button-next"><i class="fas fa-chevron-right"></i></div>
                <div class="swiper-pagination"></div>
            </div>
        </section>

        <!-- Benefits Section -->
        <section id="benefits" class="benefits-section">
            <div class="container">
                <div class="section-header">
                    <span class="section-badge">MEHRWERT & PLANUNGSSICHERHEIT</span>
                    <h2 class="section-title">Warum ALAB Energiesysteme?</h2>
                    <p class="section-subtitle">Planung, Wirtschaftlichkeit, sichere Umsetzung und langfristige Betreuung – alles aus einer Hand.</p>
                </div>
                
                <div class="benefits-grid">
                    ${createBenefitCard('calculator', 'Wirtschaftlichkeit zuerst', 'Transparente Erträge & Amortisation als Entscheidungsgrundlage.', ['Vollständige Lebensdauerkalkulation', 'Realistische Last-/Ertragsannahmen', 'Förder- & Steuer-Hinweise'])}
                    ${createBenefitCard('cube', 'Technische Planung', '3D-Dachlayout, String-Plan & Netzanschluss sauber abgestimmt.', ['Belegungsplan & Verschattungsanalyse', 'Komponenten passend zur Anwendung', 'Dokumentation für Netzbetreiber'])}
                    ${createBenefitCard('shield-alt', 'Montage & Sicherheit', 'Saubere Installation nach anerkannten Regeln der Technik.', ['Dachsysteme passend', 'DC-/AC-Schutz & NA-Schutz', 'Mess- & Prüfprotokolle'])}
                    ${createBenefitCard('chart-line', 'Service & Monitoring', 'Im Betrieb behalten wir Erträge & Verfügbarkeit im Blick.', ['Wartung und Reinigung planbar', 'Monitoring & Störungs-Alarm', 'Erweiterungen nachrüstbar'])}
                </div>
                
                <div class="cta-band-3d">
                    <div class="cta-content">
                        <div class="cta-text">
                            <span>Interesse geweckt?</span>
                            <strong>Erste Einschätzung & Beratung – unverbindlich.</strong>
                        </div>
                        <a href="https://www.alabenergiesysteme.de/angebot-einholen" class="cta-button-3d" target="_blank">
                            <span>Angebot einholen</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                    <div class="cta-3d-bg"></div>
                </div>
            </div>
        </section>

        <!-- Reviews Section -->
        <section id="reviews" class="reviews-section">
            <div class="container">
                <div class="section-header">
                    <img src="https://static.wixstatic.com/media/cac2b9_cf45e9ab667543469c80b6ac4202e990~mv2.png" alt="ALAB" style="height: 50px; margin-bottom: 20px;">
                    <h2 class="section-title">Was Kunden über ALAB sagen</h2>
                </div>
                
                <div class="swiper reviews-swiper">
                    <div class="swiper-wrapper">
                        ${createReviewCard('Saubere Planung und zügige Umsetzung. Netzbetreiber-Abnahme ohne Nachforderungen.', 'Unterallgäu')}
                        ${createReviewCard('Monitoring-Alarme haben uns frühzeitig auf Ertragsabweichungen hingewiesen.', 'Allgäu')}
                        ${createReviewCard('Sehr gute Dokumentation. Übergabe war transparent.', 'Ostallgäu')}
                        ${createReviewCard('Termintreu und sauber ausgeführt – genau wie abgestimmt.', 'Mindelheim')}
                        ${createReviewCard('Wartung mit klarer Checkliste. Bericht half bei der Versicherung.', 'Schwaben')}
                        ${createReviewCard('Sehr präzise Auslegung. Ertrag entspricht den Erwartungen.', 'Augsburg')}
                    </div>
                    <div class="swiper-pagination"></div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="faq-section">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Sie haben Fragen?</h2>
                    <h3 class="section-subtitle">Hier finden Sie Antworten.</h3>
                </div>
                
                <div class="faq-container">
                    ${createFAQItem('Was versteht man unter Photovoltaik?', 'Photovoltaik wandelt Sonnenlicht in Gleichstrom; der Wechselrichter macht daraus nutzbaren Wechselstrom für Haus, Speicher oder Einspeisung.')}
                    ${createFAQItem('Wofür brauche ich einen Stromspeicher?', 'Der Speicher verschiebt PV-Überschüsse vom Tag in Abend/Nacht. Ergebnis: höherer Eigenverbrauch, weniger Netzbezug.')}
                    ${createFAQItem('Welche Aufgabe hat der Wechselrichter?', 'Wandelt DC zu AC, regelt MPP, überwacht die Anlage und stellt die Netznormen ein.')}
                    ${createFAQItem('Warum lohnt sich Solarstrom heute wieder?', 'Höhere Strompreise + effiziente Technik = kürzere Amortisation. Mit Speicher steigt die Unabhängigkeit zusätzlich.')}
                    ${createFAQItem('Für welche Dächer ist PV geeignet?', 'Schräg-, Flach- und Hallendächer – entscheidend sind Statik, wenig Verschattung und die passende Unterkonstruktion.')}
                </div>
            </div>
        </section>

        <!-- Partners Section -->
        <section id="partners" class="partners-section">
            <div class="container">
                <div class="partners-content">
                    <span>Wir verbauen u. a.:</span>
                    <div class="partners-chips">
                        ${['Trina', 'JA Solar', 'Huawei', 'Sungrow', 'SMA', 'BYD', 'K2 Systems'].map(partner => 
                            `<span class="partner-chip">${partner}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer id="footer" class="site-footer">
            <div class="container">
                <div class="footer-content">
                    <p>© 2024 ALAB Energiesysteme. Alle Rechte vorbehalten.</p>
                    <div class="footer-links">
                        <a href="https://www.alabenergiesysteme.de/impressum" target="_blank">Impressum</a>
                        <a href="https://www.alabenergiesysteme.de/datenschutz" target="_blank">Datenschutz</a>
                    </div>
                </div>
            </div>
        </footer>
    `;
    
    appContainer.innerHTML = htmlContent;
}

// Helper function to create mega menu items
function createMegaMenuItem(title, icon, image, description, link) {
    return `
        <a href="${link}" class="menu-item" target="_blank">
            <div class="menu-item-3d">
                <img class="menu-thumb" src="${image}" alt="${title}">
                <div class="menu-content">
                    <i class="fas fa-${icon} animated-icon"></i>
                    <strong>${title}</strong>
                    <p>${description}</p>
                </div>
            </div>
        </a>
    `;
}

// Helper function to create hero slides
function createHeroSlide(badge, title, subtitle, description, link, features, icon) {
    return `
        <div class="swiper-slide">
            <div class="slide-3d-card">
                <div class="slide-content">
                    <div class="slide-badge">${badge}</div>
                    <h3 class="slide-title">${title}</h3>
                    <h4 class="slide-subtitle">${subtitle}</h4>
                    <p class="slide-desc">${description}</p>
                    <div class="slide-features">
                        ${features.map(feature => `<span><i class="fas fa-check"></i> ${feature}</span>`).join('')}
                    </div>
                    <a class="slide-cta-3d" href="${link}" target="_blank">
                        <span>Mehr erfahren</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                <div class="slide-3d-element">
                    <div class="rotating-cube">
                        <div class="cube-face front"><i class="fas fa-${icon}"></i></div>
                        <div class="cube-face back"><i class="fas fa-chart-bar"></i></div>
                        <div class="cube-face right"><i class="fas fa-solar-panel"></i></div>
                        <div class="cube-face left"><i class="fas fa-bolt"></i></div>
                        <div class="cube-face top"><i class="fas fa-leaf"></i></div>
                        <div class="cube-face bottom"><i class="fas fa-euro-sign"></i></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Helper function to create benefit cards
function createBenefitCard(icon, title, description, features) {
    return `
        <div class="benefit-card-3d">
            <div class="card-3d-inner">
                <div class="card-icon-3d">
                    <i class="fas fa-${icon}"></i>
                </div>
                <h3>${title}</h3>
                <p>${description}</p>
                <ul>
                    ${features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
}

// Helper function to create review cards
function createReviewCard(text, region) {
    return `
        <div class="swiper-slide">
            <div class="review-card-3d">
                <div class="stars">
                    ${[1,2,3,4,5].map(() => '<i class="fas fa-star"></i>').join('')}
                </div>
                <p class="review-text">"${text}"</p>
                <div class="review-author">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Region: ${region}</span>
                </div>
            </div>
        </div>
    `;
}

// Helper function to create FAQ items
function createFAQItem(question, answer) {
    return `
        <div class="faq-item">
            <div class="faq-question">
                <h3>${question}</h3>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${answer}</p>
            </div>
        </div>
    `;
}

// Initialize all interactions
function initializeInteractions() {
    // Initialize Swiper carousels
    initializeSwipers();
    
    // Header scroll effect
    initializeHeaderScroll();
    
    // FAQ accordion
    initializeFAQ();
    
    // Smooth scrolling
    initializeSmoothScroll();
    
    // 3D effects on scroll
    initialize3DEffects();
}

// Initialize Swiper carousels
function initializeSwipers() {
    // Hero Swiper
    new Swiper('.hero-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
    
    // Reviews Swiper
    new Swiper('.reviews-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
}

// Header scroll effect
function initializeHeaderScroll() {
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// FAQ accordion
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Smooth scrolling
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 3D effects on scroll
function initialize3DEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Add necessary CSS for animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .review-card-3d {
        background: white;
        border-radius: 20px;
        padding: 30px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
    }
    
    .review-card-3d:hover {
        transform: translateY(-5px);
        box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    }
    
    .stars {
        color: #f4b400;
        margin-bottom: 15px;
    }
    
    .review-text {
        font-size: 16px;
        line-height: 1.6;
        color: var(--muted);
        margin-bottom: 15px;
    }
    
    .review-author {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--muted);
        font-size: 14px;
    }
    
    .faq-section {
        padding: 80px 0;
        background: white;
    }
    
    .faq-container {
        max-width: 800px;
        margin: 0 auto;
    }
    
    .faq-item {
        background: var(--bg);
        border-radius: 16px;
        margin-bottom: 20px;
        overflow: hidden;
        transition: all 0.3s ease;
    }
    
    .faq-question {
        padding: 20px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .faq-question h3 {
        font-size: 18px;
        font-weight: 600;
        color: var(--ink);
    }
    
    .faq-question i {
        transition: transform 0.3s ease;
        color: var(--gold);
    }
    
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
    }
    
    .faq-answer p {
        padding: 0 20px 20px;
        color: var(--muted);
        line-height: 1.6;
    }
    
    .faq-item.active .faq-answer {
        max-height: 200px;
    }
    
    .faq-item.active .faq-question i {
        transform: rotate(180deg);
    }
    
    .partners-section {
        padding: 40px 0;
        background: var(--bg);
    }
    
    .partners-content {
        text-align: center;
    }
    
    .partners-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
        justify-content: center;
        margin-top: 20px;
    }
    
    .partner-chip {
        padding: 10px 20px;
        background: white;
        border-radius: 20px;
        border: 1px solid var(--border);
        font-weight: 600;
        color: var(--ink);
        transition: all 0.3s ease;
    }
    
    .partner-chip:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        border-color: var(--gold);
        background: linear-gradient(135deg, rgba(212,175,55,0.1), rgba(91,141,239,0.1));
    }
    
    .site-footer {
        background: var(--ink);
        color: white;
        padding: 40px 0;
        text-align: center;
    }
    
    .footer-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
    }
    
    .footer-links {
        display: flex;
        gap: 30px;
    }
    
    .footer-links a {
        color: white;
        text-decoration: none;
        opacity: 0.8;
        transition: opacity 0.3s ease;
    }
    
    .footer-links a:hover {
        opacity: 1;
    }
`;

document.head.appendChild(styleSheet);

console.log('✅ ALAB Professional Website initialized!');

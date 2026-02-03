// ============================================
// Gestion du thème clair/foncé
// ============================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const themeIcon = document.querySelector('.theme-icon');

// Récupérer le thème sauvegardé ou utiliser le système
const getSavedTheme = () => {
    return localStorage.getItem('theme') || 'light';
};

// Initialiser le thème
const initTheme = () => {
    const savedTheme = getSavedTheme();
    setTheme(savedTheme);
};

// Appliquer le thème
const setTheme = (theme) => {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
    
    // Ajouter une animation
    themeIcon.style.animation = 'none';
    setTimeout(() => {
        themeIcon.style.animation = 'iconRotate 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 10);
};

// Mettre à jour l'icône du thème
const updateThemeIcon = (theme) => {
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
};

// Event listener pour le toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = getSavedTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// ============================================
// Gestion des cartes et animations
// ============================================

const addCartButtons = document.querySelectorAll('.btn-add-cart');
const cartNotification = document.getElementById('cartNotification');
const productCards = document.querySelectorAll('.product-card');

// Ajouter au panier avec animation
addCartButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Créer une particule d'animation
        const rect = button.getBoundingClientRect();
        createRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
        
        // Obtenir le nom du produit
        const card = button.closest('.product-card');
        const productName = card.querySelector('.product-title').textContent;
        
        // Afficher la notification
        showNotification(productName);
        
        // Ajouter une classe d'animation au bouton
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    });
});

// Fonction pour afficher la notification
const showNotification = (productName) => {
    cartNotification.textContent = `✓ ${productName} ajouté au panier!`;
    cartNotification.classList.add('show');
    
    setTimeout(() => {
        cartNotification.classList.remove('show');
    }, 3000);
};

// Créer un effet de ripple
const createRipple = (x, y) => {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '1px';
    ripple.style.height = '1px';
    ripple.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.8), transparent)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '999';
    
    document.body.appendChild(ripple);
    
    let size = 1;
    const maxSize = 300;
    const interval = setInterval(() => {
        size += 8;
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = (x - size / 2) + 'px';
        ripple.style.top = (y - size / 2) + 'px';
        ripple.style.opacity = (1 - (size / maxSize)).toString();
        
        if (size > maxSize) {
            clearInterval(interval);
            ripple.remove();
        }
    }, 10);
};

// Animation au survol des cartes
productCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
        // Animer tous les éléments enfants
        const title = card.querySelector('.product-title');
        const description = card.querySelector('.product-description');
        
        title.style.transform = 'translateY(-2px)';
        description.style.opacity = '1';
    });
    
    card.addEventListener('mouseleave', () => {
        const title = card.querySelector('.product-title');
        
        title.style.transform = 'translateY(0)';
    });
});

// Observer pour les animations au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

productCards.forEach((card) => {
    observer.observe(card);
});

// ============================================
// Gestion des événements au clavier
// ============================================

document.addEventListener('keydown', (e) => {
    // Alt + T pour basculer le thème
    if (e.altKey && e.key === 't') {
        e.preventDefault();
        themeToggle.click();
    }
    
    // Esc pour fermer les notifications
    if (e.key === 'Escape') {
        cartNotification.classList.remove('show');
    }
});

// ============================================
// Gestion du redimensionnement
// ============================================

window.addEventListener('resize', () => {
    // Réinitialiser les animations si nécessaire
    const isMobile = window.innerWidth < 768;
    
    productCards.forEach((card) => {
        if (isMobile) {
            card.style.transform = 'none';
        }
    });
});

// ============================================
// Initialisation au chargement
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    console.log('🎨 Galerie de produits initialisée!');
    console.log('💡 Astuce: Appuyez sur Alt + T pour basculer le thème');
});

// Préférence système pour le thème
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    if (getSavedTheme() === 'light') {
        // Utiliser la préférence utilisateur sauvegardée
    } else {
        setTheme('dark');
    }
}

// Écouter les changements de préférence système
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// ============================================
// Utilitaires
// ============================================

// Performance monitoring
const logPerformance = () => {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`⚡ Temps de chargement: ${loadTime}ms`);
    }
};

window.addEventListener('load', logPerformance);

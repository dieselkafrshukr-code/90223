/**
 * script.js - Elite Motors Logic
 */

// --- Translations ---
const translations = {
    en: {
        "nav-home": "Home",
        "nav-cars": "Showroom",
        "nav-about": "About",
        "nav-contact": "Contact",
        "hero-title": "Experience Pure Performance",
        "hero-subtitle": "The ultimate destination for luxury and exotic vehicles. Drive your dream today.",
        "hero-cta-primary": "View Inventory",
        "hero-cta-secondary": "Contact Us",
        "showroom-title": "Our Premier Collection",
        "showroom-subtitle": "Handpicked luxury vehicles for the discerning driver.",
        "empty-cars": "Updates coming soon. Stay tuned for our new selection!",
        "feature-1-title": "Certified Quality",
        "feature-1-desc": "All vehicles undergo rigorous 150-point inspection.",
        "feature-2-title": "Trusted Deals",
        "feature-2-desc": "Transparent pricing and flexible financing options.",
        "feature-3-title": "24/7 Support",
        "feature-3-desc": "Dedicated concierge for all your automotive needs.",
        "footer-desc": "Redefining the luxury automotive experience. Join the elite.",
        "footer-contact-title": "Contact Us",
        "footer-hours-title": "Opening Hours",
        "footer-mon-fri": "Mon - Fri",
        "footer-sat": "Sat",
        "footer-sun": "Sun",
        "footer-closed": "Closed",
        "footer-rights": "All Rights Reserved.",
        "cart-title": "Your Cart",
        "cart-empty": "Your cart is empty.",
        "cart-total": "Total:",
        "cart-checkout": "Checkout",
        "add-to-cart": "Add to Cart",
        "view-details": "View Details"
    },
    ar: {
        "nav-home": "الرئيسية",
        "nav-cars": "المعرض",
        "nav-about": "عن الشركة",
        "nav-contact": "اتصل بنا",
        "hero-title": "اختبر الأداء النقي",
        "hero-subtitle": "الوجهة النهائية للسيارات الفاخرة والنادرة. قُد حلمك اليوم.",
        "hero-cta-primary": "تصفح المخزون",
        "hero-cta-secondary": "اتصل بنا",
        "showroom-title": "مجموعتنا المختارة",
        "showroom-subtitle": "سيارات فاخرة منتقاة بعناية للسائق المتميز.",
        "empty-cars": "سيتم إضافة السيارات قريباً. تابعونا لمشاهدة جديدنا!",
        "feature-1-title": "جودة معتمدة",
        "feature-1-desc": "تخضع جميع السيارات لفحص دقيق يشمل 150 نقطة.",
        "feature-2-title": "تعاملات موثوقة",
        "feature-2-desc": "أسعار شفافة وخيارات تمويل مرنة.",
        "feature-3-title": "دعم 24/7",
        "feature-3-desc": "كونسيرج مخصص لجميع احتياجاتك في عالم السيارات.",
        "footer-desc": "إعادة تعريف تجربة السيارات الفاخرة. انضم إلى النخبة.",
        "footer-contact-title": "اتصل بنا",
        "footer-hours-title": "ساعات العمل",
        "footer-mon-fri": "الإثنين - الجمعة",
        "footer-sat": "السبت",
        "footer-sun": "الأحد",
        "footer-closed": "مغلق",
        "footer-rights": "جميع الحقوق محفوظة.",
        "cart-title": "سلة المشتريات",
        "cart-empty": "سلة المشتريات فارغة.",
        "cart-total": "المجموع:",
        "cart-checkout": "إتمام الشراء",
        "add-to-cart": "أضف إلى السلة",
        "view-details": "عرض التفاصيل"
    }
};

// --- State Management ---
let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'light';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// --- Cars Data (Empty for now) ---
const cars = []; // User will add later

// --- DOM Elements ---
const preloader = document.getElementById('preloader');
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalAmount = document.getElementById('total-amount');
const yearSpan = document.getElementById('year');
const carsGrid = document.getElementById('cars-grid');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Hide Preloader
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 500);
    }, 1000);

    // Set Year
    yearSpan.textContent = new Date().getFullYear();

    // Apply Saved Settings
    applyLanguage(currentLang);
    applyTheme(currentTheme);
    updateCartUI();
    renderCars();

    // Event Listeners
    langToggle.addEventListener('click', toggleLanguage);
    themeToggle.addEventListener('click', toggleTheme);
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
});

// --- Functions ---

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    const isRtl = lang === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Update text content for elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update toggle button text
    langToggle.querySelector('.lang-text').textContent = isRtl ? 'EN' : 'AR';
    
    // Refresh cars grid if needed
    renderCars();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    applyTheme(currentTheme);
}

function applyTheme(theme) {
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(`${theme}-mode`);
    
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
}

function renderCars() {
    if (cars.length === 0) {
        // Keep the empty state defined in HTML
        return;
    }

    carsGrid.innerHTML = '';
    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-img">
                <img src="${car.image}" alt="${car.name}">
            </div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <p class="car-price">$${car.price.toLocaleString()}</p>
                <div class="car-actions">
                    <button class="btn primary-btn add-to-cart" onclick="addToCart(${car.id})">
                        ${translations[currentLang]['add-to-cart']}
                    </button>
                </div>
            </div>
        `;
        carsGrid.appendChild(carCard);
    });
}

function addToCart(carId) {
    const car = cars.find(c => c.id === carId);
    if (car) {
        cart.push(car);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        openCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">${translations[currentLang]['cart-empty']}</p>`;
        cartTotalAmount.textContent = '$0.00';
    } else {
        let total = 0;
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            total += item.price;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toLocaleString()}</p>
                </div>
                <button onclick="removeFromCart(${index})" class="remove-item">&times;</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
        cartTotalAmount.textContent = `$${total.toLocaleString()}`;
    }
}

// Mobile Menu Placeholder (Optional enhancement)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Add styles for active nav-links in CSS if needed
    });
}

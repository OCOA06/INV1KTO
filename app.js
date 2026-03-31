const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.getElementById('navbar');
const productsContainer = document.getElementById('products-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const sportSelect = document.getElementById('sport-select');
const noResultsDiv = document.getElementById('no-results');
const resetBtn = document.getElementById('reset-filters');

const WHATSAPP_NUMBER = '529811754477';

const products = [
    {
        id: 1,
        name: "Playera Running Elite",
        price: "$450.00 MXN",
        gender: "hombre",
        sport: "running",
        image: "IMAGENES/Screenshot 2026-03-30 214653.png",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "Top Fitness PRO",
        price: "$380.00 MXN",
        gender: "mujer",
        sport: "fitness",
        image: "IMAGENES/Screenshot 2026-03-30 214700.png",
        sizes: ["XS", "S", "M"]
    },
    {
        id: 3,
        name: "Short Pádel Master",
        price: "$520.00 MXN",
        gender: "hombre",
        sport: "padel",
        image: "IMAGENES/Screenshot 2026-03-30 214710.png",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 4,
        name: "Conjunto Deportivo Kids",
        price: "$600.00 MXN",
        gender: "niños",
        sport: "fitness",
        image: "IMAGENES/Screenshot 2026-03-30 214720.png",
        sizes: ["4A", "6A", "8A", "10A"]
    },
    {
        id: 5,
        name: "Leggings Compresión",
        price: "$590.00 MXN",
        gender: "mujer",
        sport: "running",
        image: "IMAGENES/Screenshot 2026-03-30 214730.png",
        sizes: ["S", "M", "L"]
    },
    {
        id: 6,
        name: "Playera Pádel Transpirable",
        price: "$490.00 MXN",
        gender: "mujer",
        sport: "padel",
        image: "IMAGENES/Screenshot 2026-03-30 214747.png",
        sizes: ["S", "M", "L"]
    },
    {
        id: 7,
        name: "Sudadera Entreno Ligero",
        price: "$750.00 MXN",
        gender: "hombre",
        sport: "fitness",
        image: "IMAGENES/Screenshot 2026-03-30 214756.png",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 8,
        name: "Short Running Flash",
        price: "$400.00 MXN",
        gender: "hombre",
        sport: "running",
        image: "IMAGENES/Screenshot 2026-03-30 214803.png",
        sizes: ["M", "L"]
    },
    {
        id: 9,
        name: "Top y Falda Pádel",
        price: "$850.00 MXN",
        gender: "mujer",
        sport: "padel",
        image: "IMAGENES/Screenshot 2026-03-30 214814.png",
        sizes: ["S", "M"]
    },
    {
        id: 10,
        name: "Playera Básica Fitness",
        price: "$300.00 MXN",
        gender: "hombre",
        sport: "fitness",
        image: "IMAGENES/Screenshot 2026-03-30 214633.png",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 11,
        name: "Gorra Deportiva INV1KTO",
        price: "$250.00 MXN",
        gender: "all",
        sport: "all",
        image: "IMAGENES/Screenshot 2026-03-30 214642.png",
        sizes: ["Unitalla"]
    }
];

let currentGender = 'all';
let currentSport = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

function setupEventListeners() {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled-nav');
        } else {
            navbar.classList.remove('scrolled-nav');
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentGender = e.target.dataset.value;
            filterAndRender();
        });
    });

    sportSelect.addEventListener('change', (e) => {
        currentSport = e.target.value;
        filterAndRender();
    });

    resetBtn.addEventListener('click', () => {
        currentGender = 'all';
        currentSport = 'all';

        filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn[data-value="all"]').classList.add('active');
        sportSelect.value = 'all';

        filterAndRender();
    });
}

function filterAndRender() {
    let filtered = products;

    if (currentGender !== 'all') {
        filtered = filtered.filter(p => p.gender === currentGender || p.gender === 'all');
    }

    if (currentSport !== 'all') {
        filtered = filtered.filter(p => p.sport === currentSport || p.sport === 'all');
    }

    if (filtered.length === 0) {
        productsContainer.innerHTML = '';
        noResultsDiv.classList.remove('hidden');
    } else {
        noResultsDiv.classList.add('hidden');
        renderProducts(filtered);
    }
}

function getWhatsAppUrl(product) {
    const defaultMessage = `Hola INV1KTO, me interesa comprar: *${product.name}*.\nPrecio marcado: ${product.price}.\n¿Me podrían dar más información?`;
    const encodedMessage = encodeURIComponent(defaultMessage);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

function renderProducts(items) {
    productsContainer.innerHTML = '';

    items.forEach((item, index) => {
        const _delay = (index * 0.1) % 0.5;

        const sportTag = item.sport === 'all' ? 'Accesorios' : item.sport.charAt(0).toUpperCase() + item.sport.slice(1);

        const cardHTML = `
            <div class="product-card bg-white rounded-3xl overflow-hidden flex flex-col animate-fade-in-up" style="animation-delay: ${_delay}s;">
                <div class="product-image-container relative bg-gray-100 aspect-square">
                    <img src="${item.image}" alt="${item.name}" class="product-img object-cover w-full h-full p-4" loading="lazy" onerror="this.onerror=null;this.src='https://via.placeholder.com/400x400?text=IMG';">
                    
                    <!-- Top Labels -->
                    <div class="absolute top-4 left-4 flex flex-col gap-2 relative z-10">
                        <span class="bg-white/90 backdrop-blur-sm text-brand-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                            ${sportTag}
                        </span>
                    </div>
                </div>
                
                <div class="p-6 flex flex-col flex-grow">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="font-heading font-bold text-xl text-gray-900 leading-tight">${item.name}</h4>
                    </div>
                    
                    <div class="flex items-center gap-2 mb-4">
                        <div class="text-sm text-gray-500 font-medium">Tallas:</div>
                        <div class="flex gap-1.5 flex-wrap">
                            ${item.sizes.map(s => `<span class="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md mb-1">${s}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
                        <div class="font-heading font-extrabold text-2xl text-brand-500">${item.price}</div>
                        
                        <div class="flex gap-2">
                            <button class="w-10 h-10 rounded-full bg-gray-900 hover:bg-brand-500 text-white flex items-center justify-center transition-colors shadow-md transform active:scale-95" title="Añadir al carrito">
                                <i class='bx bx-cart-add text-xl'></i>
                            </button>
                            <a href="${getWhatsAppUrl(item)}" target="_blank" class="w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-colors shadow-md transform active:scale-95" title="Comprar en WhatsApp">
                                <i class='bx bxl-whatsapp text-2xl'></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        productsContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

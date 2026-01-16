// script.js - Código JavaScript corregido y verificado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Documento cargado - Inicializando...');
    
    // Elementos del DOM
    const carouselSlides = document.querySelector('.carousel-slides');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const exploreBtns = document.querySelectorAll('.btn-explorar');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const currentYearElement = document.getElementById('current-year');
    
    // Variables de estado
    let currentSlide = 0;
    const slideInterval = 5000; // 5 segundos
    let carouselInterval;
    
    // Inicialización
    function init() {
        console.log('Inicializando aplicación...');
        showSlide(0);
        startCarousel();
        updateCurrentYear();
        setupEventListeners();
        console.log('Aplicación inicializada correctamente');
    }
    
    // ========== FUNCIONES DEL CARRUSEL ==========
    function showSlide(index) {
        console.log('Mostrando slide:', index);
        
        if (slides.length === 0) {
            console.error('No hay slides disponibles');
            return;
        }
        
        // Ajustar índice si está fuera de rango
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }
        
        console.log('Slide actual:', currentSlide);
        
        // Mover carrusel
        if (carouselSlides) {
            carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        // Actualizar puntos
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
        
        // Actualizar slides
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    function startCarousel() {
        console.log('Iniciando carrusel automático');
        if (carouselInterval) {
            clearInterval(carouselInterval);
        }
        carouselInterval = setInterval(nextSlide, slideInterval);
    }
    
    function stopCarousel() {
        console.log('Deteniendo carrusel');
        if (carouselInterval) {
            clearInterval(carouselInterval);
        }
    }
    
    // ========== FUNCIONES DEL MENÚ MÓVIL ==========
    function setupMobileMenu() {
        console.log('Configurando menú móvil');
        
        if (!mobileMenuBtn || !navLinks) {
            console.error('Elementos del menú móvil no encontrados');
            return;
        }
        
        // Función para abrir/cerrar menú
        function toggleMobileMenu() {
            console.log('Toggle menú móvil');
            navLinks.classList.toggle('active');
            
            // Cambiar ícono
            if (navLinks.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
                console.log('Menú abierto');
            } else {
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                console.log('Menú cerrado');
            }
        }
        
        // Función para cerrar menú
        function closeMobileMenu() {
            console.log('Cerrando menú móvil');
            navLinks.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        // Event listener para botón del menú
        mobileMenuBtn.addEventListener('click', function(e) {
            console.log('Click en botón menú');
            e.stopPropagation(); // Prevenir que el click se propague
            toggleMobileMenu();
        });
        
        // Event listeners para enlaces de navegación
        const navLinksElements = navLinks.querySelectorAll('a');
        navLinksElements.forEach(link => {
            link.addEventListener('click', function(e) {
                console.log('Click en enlace de navegación:', this.textContent);
                
                // Solo cerrar menú si estamos en móvil
                if (window.innerWidth <= 768) {
                    closeMobileMenu();
                }
                
                // Actualizar enlace activo
                navLinksElements.forEach(a => a.classList.remove('active'));
                this.classList.add('active');
                
                // Navegación suave para enlaces internos
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
        
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768 && 
                navLinks.classList.contains('active') && 
                !navLinks.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Cerrar menú al cambiar tamaño de ventana
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
                closeMobileMenu();
            }
        });
        
        console.log('Menú móvil configurado correctamente');
    }
    
    // ========== FUNCIONES DE NAVEGACIÓN ==========
    function setupEventListeners() {
        console.log('Configurando event listeners...');
        
        // Carrusel - controles
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                console.log('Click en botón anterior');
                prevSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                console.log('Click en botón siguiente');
                nextSlide();
            });
        }
        
        // Carrusel - puntos
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide') || '0');
                console.log('Click en punto:', slideIndex);
                showSlide(slideIndex);
            });
        });
        
        // Pausar carrusel al interactuar
        if (carouselSlides) {
            carouselSlides.addEventListener('mouseenter', function() {
                console.log('Mouse sobre carrusel - pausando');
                stopCarousel();
            });
            
            carouselSlides.addEventListener('mouseleave', function() {
                console.log('Mouse fuera de carrusel - reanudando');
                startCarousel();
            });
        }
        
        // Botones de exploración
        exploreBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetCategory = this.getAttribute('data-target');
                console.log('Click en explorar:', targetCategory);
                
                const targetElement = document.getElementById(targetCategory);
                if (targetElement) {
                    // Filtrar categoría
                    categoryFilters.forEach(filter => filter.classList.remove('active'));
                    const activeFilter = document.querySelector(`[data-category="${targetCategory}"]`);
                    if (activeFilter) activeFilter.classList.add('active');
                    
                    showCategory(targetCategory);
                    
                    // Scroll suave
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Filtros de categoría
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                console.log('Click en filtro:', category);
                
                categoryFilters.forEach(f => f.classList.remove('active'));
                this.classList.add('active');
                
                if (category === 'all') {
                    document.querySelectorAll('.menu-category').forEach(cat => {
                        cat.style.display = 'block';
                    });
                } else {
                    showCategory(category);
                }
            });
        });
        
        // Navegación suave para enlaces del header
        document.querySelectorAll('header a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                console.log('Click en enlace interno:', href);
                
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Actualizar enlace activo
                    document.querySelectorAll('header a').forEach(a => a.classList.remove('active'));
                    this.classList.add('active');
                }
            });
        });
        
        console.log('Event listeners configurados correctamente');
    }
    
    // ========== FUNCIONES DE CATEGORÍAS ==========
    function showCategory(categoryId) {
        console.log('Mostrando categoría:', categoryId);
        
        document.querySelectorAll('.menu-category').forEach(category => {
            category.style.display = 'none';
        });
        
        const targetCategory = document.getElementById(categoryId);
        if (targetCategory) {
            targetCategory.style.display = 'block';
        }
    }
    
    // ========== FUNCIONES UTILITARIAS ==========
    function updateCurrentYear() {
        if (currentYearElement) {
            const currentYear = new Date().getFullYear();
            currentYearElement.textContent = currentYear;
            console.log('Año actualizado:', currentYear);
        }
    }
    
    // ========== INICIALIZACIÓN ==========
    // Verificar que todos los elementos necesarios existan
    function checkRequiredElements() {
        const requiredElements = [
            { name: 'mobileMenuBtn', element: mobileMenuBtn },
            { name: 'navLinks', element: navLinks },
            { name: 'carouselSlides', element: carouselSlides }
        ];
        
        let allElementsPresent = true;
        
        requiredElements.forEach(item => {
            if (!item.element) {
                console.error(`Elemento requerido no encontrado: ${item.name}`);
                allElementsPresent = false;
            }
        });
        
        return allElementsPresent;
    }
    
    // Inicializar aplicación
    if (checkRequiredElements()) {
        init();
        setupMobileMenu(); // Configurar menú móvil por separado
    } else {
        console.error('No se pudo inicializar la aplicación - elementos faltantes');
    }
    
    // Debug: mostrar estado de elementos
    console.log('Estado de elementos:');
    console.log('- mobileMenuBtn:', mobileMenuBtn ? 'Encontrado' : 'No encontrado');
    console.log('- navLinks:', navLinks ? 'Encontrado' : 'No encontrado');
    console.log('- navLinks class:', navLinks ? navLinks.className : 'N/A');
    
    // ========== TEMA OSCURO/CLARO ==========
    const themeToggle = document.getElementById('themeToggle');
    
    // Cargar tema guardado
    function loadThemePreference() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = savedTheme || (prefersDark ? 'dark' : 'light');
        
        applyTheme(theme);
    }
    
    // Aplicar tema
    function applyTheme(theme) {
        console.log('Aplicando tema:', theme);
        
        if (theme === 'light') {
            document.body.classList.add('light-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                themeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
            }
        } else {
            document.body.classList.remove('light-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                themeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
            }
        }
        
        localStorage.setItem('theme', theme);
    }
    
    // Toggle de tema
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const currentTheme = localStorage.getItem('theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }
    
    // Cargar tema al iniciar
    loadThemePreference();
});

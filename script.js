// ==================== DATOS DE PRODUCTOS ====================
const productDatabase = {
    plastico: [
        {
            name: "Botella plástica",
            recyclable: true,
            instructions: [
                "Lavar el envase por dentro",
                "Retirar la tapa y etiqueta",
                "Aplastar para reducir volumen",
                "Depositar en contenedor amarillo"
            ],
            warning: "No mezclar con residuos orgánicos ni con envases que contengan restos de comida.",
            videoUrl: "https://example.com/video1"
        },
        {
            name: "Bolsa plástica",
            recyclable: false,
            instructions: [
                "Verificar si está limpia",
                "Las bolsas no son reciclables en contenedores",
                "Se pueden reutilizar para otros usos",
                "Como último recurso, depositar en residuos comunes"
            ],
            warning: "Las bolsas plásticas pueden atascar las máquinas de reciclaje.",
            videoUrl: "https://example.com/video2"
        },
        {
            name: "Vaso plástico",
            recyclable: true,
            instructions: [
                "Limpiar completamente el vaso",
                "Retirar cualquier etiqueta adhesiva",
                "Aplastar si es posible",
                "Depositar en el contenedor amarillo"
            ],
            warning: "Evitar depositar vasos con restos de bebidas o alimentos.",
            videoUrl: "https://example.com/video3"
        }
    ],
    vidrio: [
        {
            name: "Botella de vidrio",
            recyclable: true,
            instructions: [
                "Enjuagar bien la botella",
                "Retirar la tapa metálica",
                "Separar el vidrio de otros materiales",
                "Depositar en contenedor azul o verde"
            ],
            warning: "El vidrio roto debe depositarse separadamente en una bolsa de papel.",
            videoUrl: "https://example.com/video4"
        },
        {
            name: "Espejo",
            recyclable: false,
            instructions: [
                "Los espejos no son reciclables",
                "Envolver en papel grueso o periódico",
                "Depositar en residuos comunes",
                "Cuidado: pueden causar cortes"
            ],
            warning: "El vidrio de espejo contiene sustancias químicas que lo hacen no reciclable.",
            videoUrl: "https://example.com/video5"
        }
    ],
    papel: [
        {
            name: "Cartón",
            recyclable: true,
            instructions: [
                "Desmontar la caja completamente",
                "Retirar cintas adhesivas y materiales extraños",
                "Doblar en paquetes compactos",
                "Depositar en contenedor azul"
            ],
            warning: "No incluir cartón mojado o sucio con restos de comida.",
            videoUrl: "https://example.com/video6"
        },
        {
            name: "Periódico",
            recyclable: true,
            instructions: [
                "Agrupar los periódicos",
                "Atar con cordel o cuerda",
                "Mantener secos",
                "Depositar en contenedor azul"
            ],
            warning: "No mezclar con papel de aluminio o papel plastificado.",
            videoUrl: "https://example.com/video7"
        }
    ],
    electronico: [
        {
            name: "Móvil viejo",
            recyclable: true,
            instructions: [
                "Apagar y descargar completamente",
                "Retirar la batería si es posible",
                "Llevar a punto de recogida específico",
                "No depositar en contenedores comunes"
            ],
            warning: "Los dispositivos electrónicos requieren reciclaje especializado.",
            videoUrl: "https://example.com/video8"
        },
        {
            name: "Cable USB",
            recyclable: true,
            instructions: [
                "Enrollar el cable cuidadosamente",
                "Llevar a punto de recogida de e-waste",
                "No descartar como residuo común",
                "Algunos comercios aceptan cables usados"
            ],
            warning: "Los cables contienen metales valiosos que se pueden recuperar.",
            videoUrl: "https://example.com/video9"
        }
    ],
    organico: [
        {
            name: "Restos de comida",
            recyclable: true,
            instructions: [
                "Separar completamente de otros residuos",
                "Depositar en contenedor específico",
                "Se pueden compostar en casa",
                "Ayuda a reducir emisiones de metano"
            ],
            warning: "Mantener separado de plásticos y metales para evitar contaminación.",
            videoUrl: "https://example.com/video10"
        },
        {
            name: "Hojas y ramas",
            recyclable: true,
            instructions: [
                "Recopilar en montones pequeños",
                "No quemar nunca",
                "Compostar o llevar a punto verde",
                "Se pueden usar como cobertura de plantas"
            ],
            warning: "No incluir restos tratados químicamente o plantas enfermas.",
            videoUrl: "https://example.com/video11"
        }
    ]
};

// ==================== ELEMENTOS DEL DOM ====================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const resultsSection = document.getElementById('resultsSection');
const emptyState = document.getElementById('emptyState');
const productName = document.getElementById('productName');
const instructionsList = document.getElementById('instructionsList');
const warningBox = document.getElementById('warningBox');
const playBtn = document.getElementById('playBtn');
const userIcon = document.getElementById('userIcon');
const navMenu = document.getElementById('navMenu');
const searchResultsList = document.getElementById('searchResultsList');
const resultsGrid = document.getElementById('resultsGrid');
const historyModal = document.getElementById('historyModal');
const closeHistory = document.getElementById('closeHistory');

// ==================== FUNCIONES PRINCIPALES ====================

// Normalizar texto removiendo acentos y tildes
function normalizeText(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Buscar producto
function searchProduct() {
    const query = searchInput.value.trim();
    const normalizedQuery = normalizeText(query);
    
    if (!query) {
        showEmptyState();
        return;
    }

    // Buscar en todas las categorías
    const allResults = [];
    for (const category in productDatabase) {
        productDatabase[category].forEach(product => {
            if (normalizeText(product.name).includes(normalizedQuery)) {
                allResults.push(product);
            }
        });
    }

    // Si encontró resultados
    if (allResults.length > 0) {
        if (allResults.length === 1) {
            // Si solo hay un resultado, mostrar detalles directo
            displayProduct(allResults[0]);
        } else {
            // Si hay múltiples resultados, mostrar lista
            displaySearchResults(allResults);
        }
        searchInput.blur();
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        // Si no encontró
        showNotFound(query);
    }
}

// Filtrar por categoría
function filterByCategory(category) {
    if (productDatabase[category] && productDatabase[category].length > 0) {
        const product = productDatabase[category][0];
        displayProduct(product);
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Actualizar botón activo
        categoryBtns.forEach(btn => btn.classList.remove('active'));
        event.target.closest('.category-btn').classList.add('active');
    }
}

// Mostrar lista de resultados de búsqueda
function displaySearchResults(results) {
    // Mostrar/ocultar secciones
    emptyState.style.display = 'none';
    resultsSection.style.display = 'block';
    searchResultsList.style.display = 'block';
    
    // Limpiar grid anterior
    resultsGrid.innerHTML = '';
    
    // Crear tarjetas para cada resultado
    results.forEach(product => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <div class="result-card-header">
                <h4 class="result-card-title">${product.name}</h4>
                <div class="result-card-indicator ${product.recyclable ? 'recyclable' : 'not-recyclable'}">
                    <span>${product.recyclable ? '✓ Reciclable' : '✕ No reciclable'}</span>
                </div>
            </div>
            <p class="result-card-description">${product.instructions[0]}</p>
        `;
        card.addEventListener('click', () => {
            displayProduct(product);
            searchResultsList.style.display = 'none';
        });
        resultsGrid.appendChild(card);
    });
}

// Mostrar producto
function displayProduct(product) {
    // Mostrar/ocultar secciones
    emptyState.style.display = 'none';
    resultsSection.style.display = 'block';
    searchResultsList.style.display = 'none';

    // Actualizar información
    productName.textContent = product.name;
    
    // Indicador de reciclabilidad
    const indicator = document.getElementById('recyclingIndicator');
    if (product.recyclable) {
        indicator.innerHTML = '<span class="indicator-icon">✓</span><span class="indicator-text">Sí se recicla</span>';
        indicator.style.backgroundColor = 'var(--light-green)';
        indicator.style.color = 'var(--primary-green)';
    } else {
        indicator.innerHTML = '<span class="indicator-icon">✕</span><span class="indicator-text">No se recicla</span>';
        indicator.style.backgroundColor = '#ffe8e8';
        indicator.style.color = '#c81e1e';
    }

    // Instrucciones
    instructionsList.innerHTML = '';
    product.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });

    // Advertencias
    warningBox.innerHTML = `<p>${product.warning}</p>`;

    // Guardar URL de video
    playBtn.dataset.videoUrl = product.videoUrl;

    // Scroll suave
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mostrar estado vacío
function showEmptyState() {
    resultsSection.style.display = 'none';
    emptyState.style.display = 'flex';
    categoryBtns.forEach(btn => btn.classList.remove('active'));
}

// Mostrar no encontrado
function showNotFound(query) {
    emptyState.innerHTML = `
        <div class="empty-state-content">
            <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
            </svg>
            <p>No encontramos resultados para "<strong>${query}</strong>"</p>
            <p style="font-size: 0.9rem; margin-top: 0.5rem; color: var(--gray-medium);">Prueba con otro término o selecciona una categoría</p>
        </div>
    `;
    resultsSection.style.display = 'none';
    emptyState.style.display = 'flex';
}

// Reproducir video (simulado)
function playVideo() {
    const videoUrl = playBtn.dataset.videoUrl;
    alert(`En una versión real, aquí se abriría el video:\n\n${videoUrl}`);
    // En producción, se podría abrir un modal con un reproductor de video embebido
}

// ==================== EVENT LISTENERS ====================

// Menú móvil
userIcon.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú cuando se hace click fuera
document.addEventListener('click', (e) => {
    if (!userIcon.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Cerrar menú cuando se hace click en un enlace
const navLinks = navMenu.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Si es el enlace de Historial, abrir modal
        if (link.textContent.trim() === 'Historial') {
            e.preventDefault();
            historyModal.classList.add('active');
        }
        navMenu.classList.remove('active');
    });
});

// Cerrar historial modal
closeHistory.addEventListener('click', () => {
    historyModal.classList.remove('active');
});

// Cerrar historial modal al hacer click fuera
historyModal.addEventListener('click', (e) => {
    if (e.target === historyModal) {
        historyModal.classList.remove('active');
    }
});

// Cerrar historial modal con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && historyModal.classList.contains('active')) {
        historyModal.classList.remove('active');
    }
});

// Búsqueda
searchBtn.addEventListener('click', searchProduct);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchProduct();
    }
});

// Categorías
categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const category = btn.dataset.category;
        filterByCategory(category);
    });
});

// Video
playBtn.addEventListener('click', playVideo);

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
    showEmptyState();
});

// ==================== FUNCIONES ADICIONALES ====================

// Buscar automáticamente cuando el usuario deja de escribir
let searchTimeout;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        // Aquí se podría hacer sugerencias en tiempo real
    }, 300);
});

// Limpiar búsqueda al hacer click en el input
searchInput.addEventListener('focus', () => {
    // Opcional: mostrar historial de búsquedas o sugerencias
});

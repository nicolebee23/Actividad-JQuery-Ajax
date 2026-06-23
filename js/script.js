/**
 * Script JavaScript con jQuery y AJAX
 * Incluye: manipulación DOM, eventos, efectos y carga dinámica
 */

$(document).ready(function() {
    
    // Variables globales
    let peliculasData = []; // Almacena todas las películas
    let categoriaActual = 'all'; // Categoría seleccionada
    
    // ==================== CARGA INICIAL DE DATOS ====================
    
    /**
     * Función para cargar películas desde PHP mediante AJAX
     * Utiliza $.getJSON() de jQuery
     */
    function cargarPeliculas() {
        // Mostrar loader
        $('#loader').addClass('loader--visible');
        $('#moviesContainer').removeClass('movies--visible');
        
        // Petición AJAX con jQuery
        $.getJSON('php/datos.php')
            .done(function(data) {
                // Éxito: guardar datos y mostrar películas
                console.log('Películas cargadas:', data);
                peliculasData = data;
                mostrarPeliculas(data);
            })
            .fail(function(jqXHR, textStatus, errorThrown) {
                // Error: mostrar mensaje
                console.error('Error al cargar películas:', textStatus, errorThrown);
                $('#moviesContainer').html(
                    '<p style="color: white; text-align: center; grid-column: 1/-1;">' +
                    '❌ Error al cargar las películas. Por favor, verifica que el servidor esté funcionando.' +
                    '</p>'
                );
            })
            .always(function() {
                // Siempre: ocultar loader
                $('#loader').removeClass('loader--visible');
            });
    }
    
    /**
     * Función para mostrar películas en el DOM
     * @param {Array} peliculas - Array de objetos película
     */
    function mostrarPeliculas(peliculas) {
        const $container = $('#moviesContainer');
        
        // Limpiar contenedor con animación
        $container.fadeOut(300, function() {
            $container.empty();
            
            // Si no hay películas, mostrar mensaje
            if (peliculas.length === 0) {
                $container.html(
                    '<p style="color: white; text-align: center; grid-column: 1/-1; font-size: 1.3rem;">' +
                    '🎬 No se encontraron películas en esta categoría' +
                    '</p>'
                );
                $container.fadeIn(300);
                return;
            }
            
            // Crear elemento HTML para cada película
            peliculas.forEach(function(pelicula) {
                const movieCard = crearTarjetaPelicula(pelicula);
                $container.append(movieCard);
            });
            
            // Mostrar contenedor con animación
            $container.addClass('movies--visible');
            $container.fadeIn(300);
            
            // Agregar eventos click a las tarjetas
            $('.movie').on('click', function() {
                const peliculaId = $(this).data('id');
                mostrarModal(peliculaId);
            });
            
            // Efecto hover adicional con jQuery
            $('.movie').hover(
                function() {
                    // mouseenter
                    $(this).find('.movie__category').css({
                        'transform': 'scale(1.1)',
                        'box-shadow': '0 5px 15px rgba(0,0,0,0.3)'
                    });
                },
                function() {
                    // mouseleave
                    $(this).find('.movie__category').css({
                        'transform': 'scale(1)',
                        'box-shadow': 'none'
                    });
                }
            );
        });
    }
    
    /**
     * Función para crear el HTML de una tarjeta de película
     * @param {Object} pelicula - Objeto con datos de la película
     * @returns {jQuery} Elemento jQuery con la tarjeta
     */
    function crearTarjetaPelicula(pelicula) {
        return $(`
            <article class="movie" data-id="${pelicula.id}" data-category="${pelicula.categoria}">
                <div class="movie__image-container">
                    <img src="${pelicula.imagen}" alt="${pelicula.titulo}" class="movie__image">
                    <div class="movie__rating">⭐ ${pelicula.puntuacion}</div>
                </div>
                <div class="movie__body">
                    <h3 class="movie__title">${pelicula.titulo}</h3>
                    <div class="movie__info">
                        <span>📅 ${pelicula.año}</span>
                        <span>⏱️ ${pelicula.duracion}</span>
                    </div>
                    <p class="movie__description">${pelicula.descripcion}</p>
                    <span class="movie__category">${pelicula.categoria}</span>
                </div>
            </article>
        `);
    }
    
    // ==================== SISTEMA DE FILTROS ====================
    
    /**
     * Evento click en botones de filtro
     * Filtra películas por categoría
     */
    $('.filters__button').on('click', function() {
        // Remover clase active de todos los botones
        $('.filters__button').removeClass('filters__button--active');
        
        // Agregar clase active al botón clickeado
        $(this).addClass('filters__button--active');
        
        // Obtener categoría seleccionada
        categoriaActual = $(this).data('category');
        
        // Filtrar y mostrar películas
        if (categoriaActual === 'all') {
            mostrarPeliculas(peliculasData);
        } else {
            const peliculasFiltradas = peliculasData.filter(function(pelicula) {
                return pelicula.categoria === categoriaActual;
            });
            mostrarPeliculas(peliculasFiltradas);
        }
        
        // Efecto visual en el botón con jQuery
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', '');
        }, 100);
    });
    
    // ==================== MODAL ====================
    
    /**
     * Función para mostrar el modal con detalles de película
     * @param {number} peliculaId - ID de la película
     */
    function mostrarModal(peliculaId) {
        // Buscar película por ID
        const pelicula = peliculasData.find(p => p.id === peliculaId);
        
        if (!pelicula) return;
        
        // Crear contenido del modal
        const modalContent = `
            <img src="${pelicula.imagen}" alt="${pelicula.titulo}" class="modal__image">
            <h2 class="modal__title">${pelicula.titulo}</h2>
            <div class="modal__details">
                <div class="modal__detail">
                    <span class="modal__detail-label">Director</span>
                    <span class="modal__detail-value">${pelicula.director}</span>
                </div>
                <div class="modal__detail">
                    <span class="modal__detail-label">Año</span>
                    <span class="modal__detail-value">${pelicula.año}</span>
                </div>
                <div class="modal__detail">
                    <span class="modal__detail-label">Duración</span>
                    <span class="modal__detail-value">${pelicula.duracion}</span>
                </div>
                <div class="modal__detail">
                    <span class="modal__detail-label">Puntuación</span>
                    <span class="modal__detail-value">⭐ ${pelicula.puntuacion}/10</span>
                </div>
            </div>
            <p class="modal__description">${pelicula.descripcion}</p>
        `;
        
        // Insertar contenido en modal
        $('#modalBody').html(modalContent);
        
        // Mostrar modal con animación
        $('#modal').addClass('modal--visible');
        $('body').css('overflow', 'hidden'); // Prevenir scroll
    }
    
    /**
     * Función para cerrar el modal
     */
    function cerrarModal() {
        $('#modal').removeClass('modal--visible');
        $('body').css('overflow', 'auto'); // Restaurar scroll
    }
    
    // Eventos para cerrar modal
    $('#modalClose').on('click', cerrarModal);
    $('#modalOverlay').on('click', cerrarModal);
    
    // Cerrar modal con tecla ESC
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $('#modal').hasClass('modal--visible')) {
            cerrarModal();
        }
    });
    
    // ==================== EFECTOS ADICIONALES ====================
    
    /**
     * Efecto parallax en el header al hacer scroll
     */
    $(window).on('scroll', function() {
        const scrollTop = $(window).scrollTop();
        $('.header').css({
            'transform': `translateY(${scrollTop * 0.5}px)`,
            'opacity': 1 - (scrollTop / 500)
        });
    });
    
    /**
     * Animación de los botones de filtro al cargar la página
     */
    $('.filters__button').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(20px)'
        });
        
        $(this).delay(index * 100).animate({
            opacity: 1
        }, 500);
        
        setTimeout(() => {
            $(this).css('transform', 'translateY(0)');
        }, index * 100);
    });
    
    // ==================== INICIALIZACIÓN ====================
    
    // Cargar películas al iniciar
    cargarPeliculas();
    
    console.log('✅ Aplicación inicializada correctamente');
});
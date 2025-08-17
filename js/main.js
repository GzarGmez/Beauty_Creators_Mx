(function ($) {
    "use strict";
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    
    
    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 0) {
            $('.navbar').addClass('nav-sticky');
        } else {
            $('.navbar').removeClass('nav-sticky');
        }
    });
    
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });

    
    // Main carousel
    $(".carousel .owl-carousel").owlCarousel({
        autoplay: true,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        items: 1,
        smartSpeed: 300,
        dots: false,
        loop: true,
        nav : false
    });
    
    // Modal Video
$(document).ready(function(){
    // Inicializar modal de video
    var $videoSrc;  
    $('.btn-play').click(function() {
        $videoSrc = $(this).data("src");
    });
    
    $('#videoModal').on('show.bs.modal', function(){
        $("#videoModal iframe").attr('src', $videoSrc);
    });
    
    $('#videoModal').on('hide.bs.modal', function(){
        $("#videoModal iframe").attr('src', '');
    });
    
    // Pausar video al cerrar el modal
    $('#videoModal').on('hidden.bs.modal', function(){
        $("#videoModal iframe").attr('src', '');
    });
});
    



    
    // Date and time picker
    $('#date').datetimepicker({
        format: 'L'
    });
    $('#time').datetimepicker({
        format: 'LT'
    });


    // Testimonials carousel
    $(".testimonials-carousel").owlCarousel({
        center: true,
        autoplay: true,
        dots: true,
        loop: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
    
    // Related post carousel
    $(".related-slider").owlCarousel({
        autoplay: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            }
        }
    });
    
    // Inicializar carrusel (requiere jQuery y Owl Carousel)
$(document).ready(function(){
    $('.city-carousel').owlCarousel({
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            992: { items: 3 }
        }
    });
    
    // Efecto al hacer hover en tarjetas
    $('.date-card').hover(
        function() { $(this).find('.date-icon i').css('animation', 'none'); },
        function() { $(this).find('.date-icon i').css('animation', 'pulse 2s infinite'); }
    );
});



$(document).ready(function(){
    $('.courses-carousel').owlCarousel({
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        nav: true, // Flechas de navegación
        dots: false, // Oculta puntos si no los quieres
        responsive: {
            0: { 
                items: 1,
                margin: 10
            },
            576: {
                items: 2,
                margin: 15
            },
            992: {
                items: 3,
                margin: 20
            },
            1200: {
                items: 4,
                margin: 25
            }
        }
    });
});

    
})(jQuery);


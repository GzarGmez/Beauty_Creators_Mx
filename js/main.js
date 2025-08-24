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

    // Main carousel
    $(".carousel .owl-carousel").owlCarousel({
        autoplay: true,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        items: 1,
        smartSpeed: 300,
        dots: false,
        loop: true,
        nav: false
    });
    
    // Testimonials carousel
    $(".testimonials-carousel").owlCarousel({
        center: true,
        autoplay: true,
        dots: true,
        loop: true,
        responsive: {
            0:{ items:1 },
            576:{ items:1 },
            768:{ items:2 },
            992:{ items:3 }
        }
    });
    
    // COURSES CAROUSEL - SIMPLIFICADO Y FUNCIONAL
    $('.courses-carousel').owlCarousel({
        loop: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        margin: 20,
        nav: true,
        dots: false,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            992: { items: 3 }
        }
    });

    // SOLUCIÓN DEFINITIVA PARA VIDEOS - MÁS ROBUSTA
    $(document).on('click', '.btn-play', function(e) {
        e.preventDefault();
        var videoSrc = $(this).data('src');
        $('#videoModal').data('video-src', videoSrc);
    });

    $('#videoModal').on('show.bs.modal', function() {
        // Limpiar completamente primero
        var $iframe = $(this).find('iframe');
        $iframe.attr('src', '');
        
        // Esperar a que el modal esté completamente mostrado
        setTimeout(function() {
            var videoSrc = $('#videoModal').data('video-src');
            if (videoSrc) {
                $iframe.attr('src', videoSrc);
            }
        }, 300);
    });

    $('#videoModal').on('hide.bs.modal', function() {
        // Detener el video inmediatamente
        var $iframe = $(this).find('iframe');
        var tempSrc = $iframe.attr('src');
        $iframe.attr('src', '');
        
        // Limpiar datos
        $(this).removeData('video-src');
    });

    // Date and time picker
    $('#date').datetimepicker({
        format: 'L'
    });
    $('#time').datetimepicker({
        format: 'LT'
    });

})(jQuery);
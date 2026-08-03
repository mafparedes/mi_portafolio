$(document).ready(function() {

    /* 1. INICIALIZAR ANIMACIONES (AOS) */
    AOS.init({
        duration: 1000,
        once: true
    });

    /* 2. EFECTO DE TEXTO ENCRIPTADO (BAFFLE) */
    const caracteresBaffle = '█▓▓ ░░>██ ▓█▓>▓ ▓<█ ░<▒░▓ █░<█ █▒> ▓░▓< ▒▓░░';

    // Animación para el Nombre
    baffle(".nombre span")
        .set({ characters: caracteresBaffle, speed: 100 })
        .start()
        .reveal(2000);

    // Animación para la Profesión
    baffle(".profesion")
        .set({ characters: caracteresBaffle, speed: 90 })
        .start()
        .reveal(3000);

    /* 3. EFECTO DE ESCRITURA ACELERADO (T.JS) */
    $('#tagline').t({
        speed: 20, // Define la velocidad en milisegundos por carácter (menor valor = más rápido)
        beep: false,
        caret: '<span style="color:#E80000;">|</span>', 
        typing: function(elm, chr) {
            if (chr.match(/\-trigger/)) {
                $('#pow-txt').show().delay(500).fadeOut(0);
            }
        }
    });

    /* 4. BOTÓN IR ARRIBA y CONTROL DE SCROLL */
    const $btnArriba = $('#boton-arriba');
    $btnArriba.hide();

    $(window).scroll(function() {
        if ($(this).scrollTop() > 200) {
            $btnArriba.fadeIn(300);
        } else {
            $btnArriba.fadeOut(300);
        }
    });

    $btnArriba.click(function() {
        $('body, html').animate({ scrollTop: '0px' }, 500);
        return false;
    });

    /* 5. NAVEGACIÓN SUAVE */
    $('a[href^="#"]').on('click', function(event) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80 
            }, 800);
        }
    });

    /* 6. LIMPIEZA AUTOMÁTICA DEL FORMULARIO */
    $('.formulario-contacto').on('submit', function() {
        const formulario = this;
        setTimeout(function() {
            formulario.reset();
        }, 100);
    });

});
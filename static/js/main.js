$(document).ready(function(){

    /* 1. INICIALIZAR ANIMACIONES (AOS) */
    AOS.init({
        duration: 1000,
        once: true
    });

    /* 2. EFECTO DE TEXTO ENCRIPTADO (BAFFLE) */

    // --- NUEVO: EFECTO PARA EL NOMBRE ---
    const nombre = baffle(".nombre span"); // Selecciona el texto dentro del div 'nombre'
    nombre.set({
        characters: '█▓▓ ░░>██ ▓█▓>▓ ▓<█ ░<▒░▓ █░<█ █▒> ▓░▓< ▒▓░░',
        speed: 100 // Velocidad de cambio de letras
    });
    nombre.start();
    nombre.reveal(2000); // Se revela a los 2 segundos (antes que la profesión)


    // --- EFECTO PARA LA PROFESIÓN (El que ya tenías) ---
    const profesion = baffle(".profesion");
    profesion.set({
        characters: '█▓▓ ░░>██ ▓█▓>▓ ▓<█ ░<▒░▓ █░<█ █▒> ▓░▓< ▒▓░░',
        speed: 90
    });
    profesion.start();
    profesion.reveal(3000); // Se revela a los 3 segundos


    /* 3. EFECTO DE ESCRITURA (T.JS) */
    $('#tagline').t({
        beep: false,
        caret: '<span style="color:#E80000;">|</span>', 
        typing: function(elm, chr){
            if(chr.match(/\-trigger/))
                $('#pow-txt').show().delay(500).fadeOut(0);
        }
    });

    /* 4. BOTÓN IR ARRIBA */
    $('#boton-arriba').hide();

    $(window).scroll(function(){
        if( $(this).scrollTop() > 200 ){
            $('#boton-arriba').fadeIn(300);
        } else {
            $('#boton-arriba').fadeOut(300);
        }
    });

    $('#boton-arriba').click(function(){
        $('body, html').animate({
            scrollTop: '0px'
        }, 500);
        return false;
    });

    /* 5. NAVEGACIÓN SUAVE */
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80 
            }, 800);
        }
    });
});
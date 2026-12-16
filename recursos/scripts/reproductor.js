var medio, barra, progreso, play;
var reiniciar, retrasar, adelantar, silenciar;
var menosVolumen, masVolumen;
var maximo, bucle;

function redimensionaBarra() {
    if (!medio.ended) {
        var total = parseInt(medio.currentTime * maximo / medio.duration);
        progreso.style.width = total + 'px';
    } else {
        progreso.style.width = '0px';
        play.value = '\u25BA';
        window.clearInterval(bucle);
    }
}

function desplazarMedio(e) {
    if (!medio.paused && !medio.ended) {
        var ratonX = e.clientX - barra.getBoundingClientRect().left;
        var nuevoTiempo = ratonX * medio.duration / maximo;
        medio.currentTime = nuevoTiempo;
        progreso.style.width = ratonX + 'px';
    }
}

function accionPlay() {
    if (!medio.paused && !medio.ended) {
        medio.pause();
        play.value = '\u25BA';
        window.clearInterval(bucle);
    } else {
        medio.play();
        play.value = '||';
        bucle = setInterval(redimensionaBarra, 1000);
    }
}

function accionReiniciar() {
    medio.currentTime = 0;
    progreso.style.width = '0px';
    medio.play();
    play.value = '||';
    window.clearInterval(bucle);
    bucle = setInterval(redimensionaBarra, 1000);
}

function accionRetrasar() {
    medio.currentTime = Math.max(0, medio.currentTime - 5);
}

function accionAdelantar() {
    medio.currentTime = Math.min(medio.duration, medio.currentTime + 5);
}

function accionSilenciar() {
    medio.muted = !medio.muted;

    if (medio.muted) {
        silenciar.value = 'escuchar';
    } else {
        silenciar.value = 'silenciar';
    }
}

function bajarVolumen() {
    medio.volume = Math.max(0, medio.volume - 0.1);
}

function subirVolumen() {
    medio.volume = Math.min(1, medio.volume + 0.1);
}

function iniciar() {
    maximo = 700;

    medio = document.getElementById('medio');
    barra = document.getElementById('barra');
    progreso = document.getElementById('progreso');
    play = document.getElementById('play');

    reiniciar = document.getElementById('reiniciar');
    retrasar = document.getElementById('retrasar');
    adelantar = document.getElementById('adelantar');
    silenciar = document.getElementById('silenciar');
    menosVolumen = document.getElementById('menosVolumen');
    masVolumen = document.getElementById('masVolumen');

    play.addEventListener('click', accionPlay, false);
    reiniciar.addEventListener('click', accionReiniciar, false);
    retrasar.addEventListener('click', accionRetrasar, false);
    adelantar.addEventListener('click', accionAdelantar, false);
    silenciar.addEventListener('click', accionSilenciar, false);
    menosVolumen.addEventListener('click', bajarVolumen, false);
    masVolumen.addEventListener('click', subirVolumen, false);

    barra.addEventListener('click', desplazarMedio, false);
}

window.addEventListener('load', iniciar, false);

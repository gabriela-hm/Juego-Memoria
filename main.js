// NAVEGACIÓN ENTRE EL MAPA, LOS MUNDOS Y EL JUEGO
const pantallaMapa = document.getElementById('pantallaMapa');
const pantallaMundo = document.getElementById('pantallaMundo');
const pantallaJuego = document.getElementById('pantallaJuego');
const pantallaCiencia = document.getElementById('pantallaCiencia');
const tituloMundo = document.getElementById('tituloMundo');
const descripcionMundo = document.getElementById('descripcionMundo');

function mostrarPantalla(pantallaActiva) {
    pantallaMapa.hidden = pantallaActiva !== pantallaMapa;
    pantallaMundo.hidden = pantallaActiva !== pantallaMundo;
    pantallaCiencia.hidden = pantallaActiva !== pantallaCiencia;
    pantallaJuego.hidden = pantallaActiva !== pantallaJuego;
}

function entrarMundo(nombre) {
    if(nombre === 'Ciencia'){
        mostrarPantalla(pantallaCiencia);
        return;
    }
    tituloMundo.textContent = `Mundo de ${nombre}`;
    descripcionMundo.textContent = `Has seleccionado la temática ${nombre}.`;
    mostrarPantalla(pantallaMundo);
}

document.querySelectorAll('.boton-mundo').forEach((boton) => {
    boton.addEventListener('click', () => entrarMundo(boton.dataset.mundo));
});

document.getElementById('btnVolverMapa').addEventListener('click', () => {
    mostrarPantalla(pantallaMapa);
});

document.getElementById('btnVolverMapaCiencia').addEventListener('click', () =>{
    mostrarPantalla(pantallaMapa);
});

document.getElementById('btnProbarJuego').addEventListener('click', () => {
    mostrarPantalla(pantallaJuego);
});

document.getElementById('btnVolverDesdeJuego').addEventListener('click', () => {
    mostrarPantalla(pantallaMapa);
});

//JUEGO DE MEMORIA
let cardmove = 0;
let card1 = null;
let card2 = null;
let firstResult = null;
let secondResult = null;
let move = 0;
let hit = 0;
let timer1 = false;
let timer2 = 30;
let initialTimer = 30;
let countdownId = null;
let seeMove = document.getElementById('move');
let seeHit = document.getElementById('hit');
let seetimer = document.getElementById('t-left');
let winAudio = new Audio('sounds/win.wav');
let loseAudio = new Audio('sounds/lose.wav');
let clickAudio = new Audio('sounds/click.wav');
let rigthAudio = new Audio('sounds/rigth.wav');
let wrongAudio = new Audio('sounds/wrong.wav');


let numbers = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
numbers = numbers.sort(() => Math.random() - 0.5);

function timerCounter() {
    countdownId = setInterval(() => {
        timer2--;
        seetimer.innerHTML = `Tiempo: ${timer2} segundos`;
        if (timer2 === 0) {
            clearInterval(countdownId);
            blockCard();
            loseAudio.play();
        }
    }, 1000);
}

function blockCard() {
    for (let i = 0; i <= 15; i++) {
        let blockCard = document.getElementById(i);
        blockCard.innerHTML = `<img src="IMG/${numbers[i]}.png" alt="Carta ${numbers[i]}">`;
        blockCard.disabled = true;
    }
}


function uncover(id) {
    if (timer2 === 0 || hit === 8) return;

    if (timer1 === false) {
        timerCounter();
        timer1 = true;
    }

    if (cardmove === 2) {
        card1.innerHTML = ' ';
        card2.innerHTML = ' ';
        card1.disabled = false;
        card2.disabled = false;
        cardmove = 0;
    }

    cardmove++;

    if (cardmove === 1) {
        card1 = document.getElementById(id);
        firstResult = numbers[id];
        card1.innerHTML = `<img src="IMG/${firstResult}.png" alt="Carta ${firstResult}">`;
        clickAudio.play();
        card1.disabled = true;
    } else if (cardmove === 2) {
        card2 = document.getElementById(id);
        secondResult = numbers[id];
        card2.innerHTML = `<img src="IMG/${secondResult}.png" alt="Carta ${secondResult}">`;
        clickAudio.play();
        card2.disabled = true;

        move++;
        seeMove.innerHTML = `Movimientos: ${move}`;

        if (firstResult === secondResult) {
            cardmove = 0;
            hit++;
            seeHit.innerHTML = `Aciertos: ${hit}`;
            rigthAudio.play();

            if (hit === 8) {
                winAudio.currentTime = 0;
                winAudio.play();
                clearInterval(countdownId);
                seeHit.innerHTML = `Aciertos: ${hit} 💪`;
                seetimer.innerHTML = `Genial, solo demoraste ${initialTimer - timer2} segundos`;
                seeMove.innerHTML = `Movimientos: ${move} 🤗`;
            }
        } else {
            wrongAudio.currentTime = 0;
            wrongAudio.play();
        }
    }
}

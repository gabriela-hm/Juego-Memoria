
let cardmove = 0;
let card1 = null;
let card2 = null;
let firstResult = null;
let secondResult = null;
let move = 0
let hit =  0;
let timer1 = false;
let timer2 = 30;
let initialTimer = 30;
let countdownId = null;

let seeMove = document.getElementById('move');
let seeHit = document.getElementById('hit');
let seetimer = document.getElementById('t-left');

//Generacion de numeros aleatorios
let numbers = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numbers = numbers.sort(()=>{return Math.random()-0.5})
console.log(numbers);


function timerCounter(){
    countdownId = setInterval(()=>{
        timer2--;
        seetimer.innerHTML = `Tiempo: ${timer2} segundos`;
        if (timer2 == 0){
            clearInterval(countdownId);
            blockCard();
        }
    },1000);
}

function blockCard(){
    for (let i = 0; i<=15; i++){
        let blockCard = document.getElementById(i);
        blockCard.innerHTML = numbers[i];
        blockCard.disabled = true;
    }
}
//funcion principal
function uncover(id){

    if(timer1 == false){
        timerCounter();
        timer1 = true;
    }

    cardmove++;
    //mostrar primer numero
    if(cardmove == 1){
        card1 = document.getElementById(id);
        firstResult = numbers[id];
        card1.innerHTML = firstResult;

        //deshabilitar primer boton
        card1.disabled = true;
    }else if(cardmove == 2){
        //mostar seegndo numero
        card2 = document.getElementById(id)
        secondResult = numbers[id];
        card2.innerHTML = secondResult;
        
        //deshabilitar second boton
        card2.disabled = true;

        //incrementar movimientos
        move++;
        seeMove.innerHTML = `Movimientos: ${move}`;

        if(firstResult == secondResult){
            cardmove = 0;

            //aumentar aciertos
            hit++;
            seeHit.innerHTML = `Aciertos: ${hit}`;

            if(hit == 8){
                clearInterval(countdownId);
                seeHit.innerHTML = `Aciertos: ${hit} 💪`
                seetimer.innerHTML = `Genial, solo demoraste ${initialTimer - timer2} segundos`
                seeMove.innerHTML = `Movimientos: ${move} 🤗`
            }
        }else {
            //mostrar valores momentaneamente
            setTimeout(() =>{
                card1.innerHTML = ' ';
                card2.innerHTML = ' ';
                card1.disabled = false;
                card2.disabled = false;
                cardmove = 0;
            },900);
        }
    }

}
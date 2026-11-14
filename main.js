
let cardmove = 0;
let card1 = null;
let card2 = null;
let firstResult = null;
let secondResult = null;
let move = 0

//Generacion de numeros aleatorios
let numbers = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numbers = numbers.sort(()=>{return Math.random()-0.5})
console.log(numbers);

//funcion principal
function uncover(id){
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
    }

}
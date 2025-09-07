let numeroSecreto = 0
let intentos = 0
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(`${numeroDeUsuario} numero de usuario`);


    console.log(`${intentos} intentos`);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        //console.log('Acertaste el número!');
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;

        //Se manda a llamar la funcion caja
        limpiarCaja();
    }
    return;
}

//Funcion para limpiar la caja en caso de que el usuario no haya acertado
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los núneros posibles');
    } else {

        //con include valida si el número generado está en la lista de los sorteados, si si regresa el valor del numero secreto diferente a los ya generados
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            //si el numero está dentro de la lista genera un numero nuevo y diferente y retorna su valor
            return generarNumeroSecreto();
        } else {
            //inserta el numero generado en la lista de los sorteados
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}
/*
Codigo de arriba
Genera un número aleatorio entre 1 y 10.
Verifica si ese número ya está en la lista de números sorteados (listaNumerosSorteados).
Si ya está, vuelve a llamar a la función para generar otro número diferente.
Si no está, lo agrega a la lista y lo retorna.
*/

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número top secret, jeje!');
    asignarTextoElemento('p', `Anda vamos a jugar,Indica un número del 1 al ${numeroMaximo}`);
    //Generar n+umero aleatorio
    numeroSecreto = generarNumeroSecreto();
    console.log(`${numeroSecreto} numero secreto`);
    //Inicializar el numero de intentos
    intentos = 1;
}


function reiniciarJuego() {
    //Limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalos de números
    //Generar n+umero aleatorio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar en boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();

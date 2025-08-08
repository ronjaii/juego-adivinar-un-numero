// Variables globales del juego
let numeroSecreto = 0;        // Almacena el número que el jugador debe adivinar
let intentos = 0;            // Contador de intentos del jugador
let listaNumerosSorteados = []; // Lista para evitar números repetidos
let numeroMaximo = 10;       // Límite superior del rango de números

/**
 * Actualiza el contenido de un elemento HTML
 * @param {string} elemento - Selector CSS del elemento a modificar
 * @param {string} texto - Nuevo texto a asignar
 */
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

/**
 * Verifica si el número ingresado por el usuario coincide con el número secreto
 * Actualiza los mensajes y el estado del juego según el resultado
 */
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        // El usuario adivinó el número
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // El usuario no acertó - dar pista si el número es mayor o menor
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

/**
 * Limpia el campo de entrada del usuario
 */
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

/**
 * Genera un número aleatorio único entre 1 y numeroMaximo
 * Evita repetir números ya utilizados usando listaNumerosSorteados
 * @returns {number} Número aleatorio generado
 */
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    // Verificar si ya se han usado todos los números posibles
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        // Verificar si el número generado ya fue usado
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            // Si el número ya fue usado, generar otro recursivamente
            return generarNumeroSecreto();
        } else {
            // Agregar el nuevo número a la lista y devolverlo
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

/**
 * Inicializa o reinicia las condiciones del juego
 * - Establece los mensajes iniciales
 * - Genera un nuevo número secreto
 * - Reinicia el contador de intentos
 */
function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

/**
 * Reinicia el juego a sus condiciones iniciales
 * - Limpia el campo de entrada
 * - Reinicia mensajes y variables
 * - Deshabilita el botón de nuevo juego
 */
function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

// Iniciar el juego al cargar la página
condicionesIniciales();
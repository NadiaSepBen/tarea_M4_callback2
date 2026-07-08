function mostrarMensaje(mensaje) {
    alert(mensaje);
}

// FASE 1
function hackear_terminal(callback) {
    const pin = prompt("Ingresa el PIN numérico de acceso:");

    if (!isNaN(pin) && pin.trim() !== "") {
        callback("Acceso concedido. Código numérico aceptado. Gatitos a salvo en el primer perímetro.");
    } else {
        callback("¡ALARM! Caracteres inválidos detectados. Despliegue de seguridad iniciado.");
    }
}

// FASE 2
function decodificar_frecuencia(numero, callback) {
    let sumaImpares = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            sumaImpares += i;
        }
    }

    setTimeout(() => {
        callback("Bóveda abierta. La frecuencia de resonancia fue " + sumaImpares + ". Este cálculo se completó hace 5 segundos.");
    }, 5000);
}

function iniciarFase2() {
    const numero = Number(prompt("Ingresa un número para decodificar la frecuencia:"));

    decodificar_frecuencia(numero, mostrarMensaje);
}

// FASE 3
function sobrecargar_nucleo(numero, callback_exito, callback_peligro) {
    let sumaActual = 0;
    let sumaTotal = 0;

    for (let i = 1; i <= numero; i++) {
        sumaActual += i;
        sumaTotal += sumaActual;
    }

    if (sumaTotal < 1000) {
        callback_exito("Sistema desactivado con éxito. Michis liberados. Carga inyectada: " + sumaTotal);
    } else {
        callback_peligro("¡PELIGRO INMINENTE! Sobrecarga de " + sumaTotal + " detectada. El núcleo colapsará.");
    }
}

function iniciarFase3() {
    const numero = Number(prompt("Ingresa un número para sobrecargar el núcleo:"));

    sobrecargar_nucleo(numero, mostrarMensaje, mostrarMensaje);
}
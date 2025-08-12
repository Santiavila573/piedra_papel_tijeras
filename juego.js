function opcion(humano) {
    var resultado_texto = ["empatas", "ganas", "pierdes"];
    var nombre = ["piedra", "papel", "tijera", "lagarto", "spock"];
    
    var jugada = [
        [0, 1, 2, 2, 1],
        [2, 0, 1, 1, 2],
        [1, 2, 0, 2, 1],  
        [1, 2, 1, 0, 2],
        [2, 1, 2, 1, 0]
    ];

    var cpu = Math.floor((Math.random() * 5));
    var resultado = jugada[cpu][humano];
    
    console.log("HUMANO: " + nombre[humano]);
    console.log("CPU: " + nombre[cpu]);
    console.log(resultado_texto[resultado]);

    // Reproducir audio con voz del navegador
    reproducirAudio("HUMANO: " + nombre[humano], false);
    
    // Pequeño delay para que no se superpongan las voces
    setTimeout(() => {
        reproducirAudio("CPU: " + nombre[cpu], false);
    }, 1000);
    
    setTimeout(() => {
        reproducirAudio(resultado_texto[resultado], false);
    }, 2000);
}

// Función para reproducir audio con voz del navegador
function reproducirAudio(texto, esCPU = false) {
    const mensaje = new SpeechSynthesisUtterance(texto);
    
    window.speechSynthesis.speak(mensaje);
}

// Función para probar la voz del CPU
function probarVozCPU() {
    const texto = "Hola, soy tu oponente en el juego. ¿Estás listo para jugar?";
    reproducirAudio(texto, false);
}

// Inicializar voces del navegador
window.speechSynthesis.onvoiceschanged = function() {
    console.log('Voces del navegador disponibles:', window.speechSynthesis.getVoices().length);
};


// ======================================
//  SELECCIÓN DE ELEMENTOS HTML
// ======================================
let paletaColores = [];
let columnasBloqueadas = [];
const botonGenerar = document.getElementById('boton-generar');
const toastGenerar = document.getElementById('toast-generar');
const toastCopiar = document.getElementById('toast-copiar');
const tamanoColumna = document.getElementById('tamano-columnas');
const cantidadColumnas = document.getElementById('cantidad');
const formatoColor = document.getElementById('formato');
const columna = document.getElementsByClassName('columna');
const botonCandado = document.getElementsByClassName('boton-candado');
const botonCopiar = document.getElementsByClassName('icono-guardar');

// ======================================
//  FUNCIONES AUXILIARES
// ======================================

// Genera un número aleatorio entre un rango de valores
function numeroAleatorio(min, max) {
  const numeroRandom = Math.random();
  
  return Math.floor(numeroRandom * (max - min + 1)) + min;
}

// Cambia colores HEX a RGB 
function cambioColorHexRgb(color) {
  let arrayRgb = [];

  for (let i = 1; i < 6; i += 2) {
    arrayRgb.push(parseInt((color.slice(i, i + 2)), 16));
  };
  return (arrayRgb[0] * 0.2126) + (arrayRgb[1] * 0.7152) + (arrayRgb[2] * 0.0722);
};

// ======================================
//  FUNCIONES PRINCIPALES
// ======================================

// Genera un color HEX aleatorio
function coloresHex() {
  
  const caracteres = "0123456789ABCDEF";

  for (let i = 0; i < Number(cantidadColumnas.value); i++) {
    let colorHex = "#";
    
    if (botonCandado[i].dataset.block === 'false') {
      for (let i = 0; i < 6; i++) {
        let numRandom = numeroAleatorio(0, caracteres.length - 1);
        colorHex += caracteres[numRandom];
      }
      paletaColores[i] = {
        color: colorHex,
        nombre: colorHex,
        luminancia: cambioColorHexRgb(colorHex)
      };
    }
  }
};

// Muestra toast en la pantalla
function mostrarToast(elemento, mensaje) {
  let tiempo = null;
  
  elemento.textContent = mensaje;
  elemento.classList.remove("visible")
  elemento.classList.add("visible");

  clearTimeout(tiempo)

  tiempo = setTimeout(() => {
    elemento.classList.remove("visible");
  }, 1000);
}

// Crea columnas según la cantidad seleccionada por el usuario
function crearColumnas(tamano) {

  tamanoColumna.innerHTML = "";

  for (let i = 0; i < tamano; i++) {

    const columna = document.createElement('div');
    columna.classList.add('columna');
    tamanoColumna.appendChild(columna);

    const textoColumna = document.createElement('div');
    textoColumna.classList.add('texto-columna');

    const candado = document.createElement('button');
    candado.classList.add('boton-candado');
    candado.dataset.block = 'false';
    candado.dataset.tooltip = "Bloquear este color";

    const copiar = document.createElement('button');
    copiar.classList.add('icono-guardar');
    copiar.dataset.tooltip = "Copiar color";

    columna.appendChild(textoColumna);
    columna.appendChild(candado);
    columna.appendChild(copiar);

    //Agrega los candados al crear las columnas
    botonCopiar[i].innerHTML = iconoGuardar;
    botonCandado[i].innerHTML = candadoAbierto;

    botonCandado[i].addEventListener('click', () => {
      if (botonCandado[i].dataset.block === 'false') {
        botonCandado[i].innerHTML = candadoCerrado;
        botonCandado[i].dataset.block = 'true';
        botonCandado[i].dataset.tooltip = "Desbloquear este color";
      } else {
        botonCandado[i].innerHTML = candadoAbierto;
        botonCandado[i].dataset.block = 'false';
        botonCandado[i].dataset.tooltip = "Bloquear este color";
      }
    })
    botonCopiar[i].addEventListener('click', () =>{
      mostrarToast(toastCopiar, "Color " + paletaColores[i].color + " copiado!");
    })
};
  }


//Rellena la paleta de colores con colores aleatorios y asegura que los tonos no sean demasiado 
function rellenarPaleta() {

  for (let i = 0; i < Number(cantidadColumnas.value); i++) {

    //Condicion de candado para saber si generar un color nuevo o mostrar el mismo
    if (botonCandado[i].dataset.block === 'false') {

      let colorAleatorioHSL = `hsl(${numeroAleatorio(0, 359)}, ${numeroAleatorio(10, 90)}%, ${numeroAleatorio(10, 90)}%)`;

      let diferenciaTono = "";
      let diferenciaLuminosidad = "";

      //Calculo primera luminosidad para poder guardar el primer valor
      let luminosidadNueva = Number(colorAleatorioHSL.slice(4, -2).split(",")[2]);
      let luminosidad = luminosidadNueva;

      if (i > 0) {

        let intentos = 0;

        while ((diferenciaTono < 40 && diferenciaLuminosidad < 10) && intentos < 100) {

          colorAleatorioHSL = `hsl(${numeroAleatorio(0, 359)}, ${numeroAleatorio(10, 90)}%, ${numeroAleatorio(10, 90)}%)`;

          const colorAnterior = paletaColores[i - 1].color;

          //Traigo el color anterior para comparar los tonos con el nuevo
          let tonoAnterior = Number(colorAnterior.slice(4, -1).split(",")[0]);
          let luminosidadAnterior = Number(colorAnterior.slice(4, -2).split(",")[2]);

          let tonoNuevo = Number(colorAleatorioHSL.slice(4, -1).split(",")[0]);
          luminosidadNueva = Number(colorAleatorioHSL.slice(4, -2).split(",")[2]);

          //Calcula diferencia real para la comparacion de colores
          diferenciaTono = Math.abs(tonoNuevo - tonoAnterior);
          diferenciaLuminosidad = Math.abs(luminosidadNueva - luminosidadAnterior);

          diferenciaTono = Math.min(diferenciaTono, 360 - diferenciaTono);

          intentos++;

        }
        luminosidad = luminosidadNueva;
      }

      paletaColores[i] = {
        color: colorAleatorioHSL,
        luminosidad: luminosidad
      };
    }
  }
}

//Agrega el color de fondo y el texto a cada columna según la paleta generada
function contenidoColumnas() {

  if (formatoColor.value === "hsl") {
    const textoColumna = document.getElementsByClassName('texto-columna');

    rellenarPaleta();

    for (let i = 0; i < Number(cantidadColumnas.value); i++) {
      columna[i].style.backgroundColor = paletaColores[i].color;
      textoColumna[i].textContent = paletaColores[i].color;

      //Decide si el texto sera blanco o negro
      if (paletaColores[i].luminosidad <= 50) {
        textoColumna[i].style.color = 'white';
        botonCandado[i].style.color = 'white';
        botonCopiar[i].style.color = 'white';
      } else {
        textoColumna[i].style.color = 'black';
        botonCandado[i].style.color = 'black';
        botonCopiar[i].style.color = 'black';
      }
    }
  } else {
    const textoColumna = document.getElementsByClassName('texto-columna');

    coloresHex();

    for (let i = 0; i < Number(cantidadColumnas.value); i++) {

      columna[i].style.backgroundColor = paletaColores[i].color;
      textoColumna[i].textContent = paletaColores[i].nombre;

      //Decide si el texto sera blanco o negro
      if (paletaColores[i].luminancia < 126) {
        textoColumna[i].style.color = 'white';
        botonCandado[i].style.color = 'white';
        botonCopiar[i].style.color = 'white';
      } else {
        textoColumna[i].style.color = 'black';
        botonCandado[i].style.color = 'black';
        botonCopiar[i].style.color = 'black';
      }
    }
  }
};

//Guarda la columna entera que este bloqueada al momento
function guardarColumnaBloqueada() {
  columnasBloqueadas = [];

  for (let i = 0; i < botonCandado.length; i++) {
    if (botonCandado[i].dataset.block === 'true') {
      columnasBloqueadas.push(i);
    }
  }
}

//Ordenas las columnas bloqueadas en la nueva selección
function crearColumnasBloqueadas() {
  for (let i = 0; i < columnasBloqueadas.length; i++) {
    const numColumna = columnasBloqueadas[i];

    if (numColumna < Number(cantidadColumnas.value)) {
      botonCandado[numColumna].dataset.block = 'true';
      botonCandado[numColumna].innerHTML = candadoCerrado;
    }
  }
}

// ======================================
//  EVENTOS
// ======================================

botonGenerar.addEventListener('click', () => { 
  mostrarToast(toastGenerar, "¡Paleta generada!");
  contenidoColumnas();
}
);

cantidadColumnas.addEventListener('change', () => {

  guardarColumnaBloqueada();
  crearColumnas(Number(cantidadColumnas.value));
  crearColumnasBloqueadas();
  contenidoColumnas();
});

// ======================================
//  INICIALIZACIÓN
// ======================================

window.addEventListener('load', () => {
  crearColumnas(Number(cantidadColumnas.value));
  contenidoColumnas();
});

// ======================================
//  ICONOS
// ======================================

const candadoCerrado = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock preview-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
const candadoAbierto = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-open preview-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
const iconoGuardar = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy preview-icon"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';


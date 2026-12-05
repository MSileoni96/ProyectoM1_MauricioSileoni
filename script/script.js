
// ======================================
// 1. SELECCIÓN DE ELEMENTOS HTML
// ======================================

let paletaColores = [];
let tiempo = null;
const botonGenerar = document.getElementById('boton-generar');
const toast = document.getElementById('toast');
const tamanoColumna = document.getElementById('tamano-columnas');
const cantidadColumnas = document.getElementById('cantidad');
const formatoColor = document.getElementById('formato');
const columna = document.getElementsByClassName('columna');

// ======================================
// 2. FUNCIONES AUXILIARES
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
// 3. FUNCIONES PRINCIPALES
// ======================================

// Genera un color HEX aleatorio
function coloresHex() {
  paletaColores = [];
  const caracteres = "0123456789ABCDEF";

  for (let i = 0; i < Number(cantidadColumnas.value); i++) {

    let colorHex = "#";
    for (let i = 0; i < 6; i++) {
      let numRandom = numeroAleatorio(0, caracteres.length - 1);
      colorHex += caracteres[numRandom];
    }
    paletaColores.push({
      color: colorHex,
      nombre: colorHex,
      luminancia: cambioColorHexRgb(colorHex)
    })


  }
};

// Muestra toast en la pantalla
function mostrarToast(mensaje) {

  toast.textContent = mensaje;
  toast.classList.remove("visible")
  toast.classList.add("visible");

  clearTimeout(tiempo)

  tiempo = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2000);
}

// Crea columnas según la cantidad seleccionada por el usuario
function crearColumnas(tamano) {
  console.log(tamanoColumna);
  tamanoColumna.innerHTML = "";


  for (let i = 0; i < tamano; i++) {

    const columna = document.createElement('div');
    columna.classList.add('columna');
    tamanoColumna.appendChild(columna);

    const textoColumna = document.createElement('div');
    textoColumna.classList.add('texto-columna');


    columna.appendChild(textoColumna);
  }

}

//Rellena la paleta de colores con colores aleatorios y asegura que los tonos no sean demasiado 
function rellenarPaleta() {
  paletaColores = [];

  for (let i = 0; i < Number(cantidadColumnas.value); i++) {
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

    paletaColores.push({
      color: colorAleatorioHSL,
      luminosidad: luminosidad
    });
  }
}


//Agrega el color de fondo y el texto a cada columna según la paleta generada
function contenidoColumnas() {

  if (formatoColor.value === "hsl") {
    const textoColumna = document.getElementsByClassName('texto-columna');

    rellenarPaleta();

    for (let i = 0; i < paletaColores.length; i++) {
      columna[i].style.backgroundColor = paletaColores[i].color;
      textoColumna[i].textContent = paletaColores[i].color;

      console.log(paletaColores[i].luminosidad);

      //Decide si el texto sera blanco o negro
      if (paletaColores[i].luminosidad <= 50) {
        textoColumna[i].style.color = 'white';
      } else {
        textoColumna[i].style.color = 'black';
      }
    }
  } else {
    const textoColumna = document.getElementsByClassName('texto-columna');

    coloresHex();

    for (let i = 0; i < paletaColores.length; i++) {

      columna[i].style.backgroundColor = paletaColores[i].color;
      textoColumna[i].textContent = paletaColores[i].nombre;

      //Decide si el texto sera blanco o negro
      if (paletaColores[i].luminancia < 126) {
        textoColumna[i].style.color = 'white';
      } else {
        textoColumna[i].style.color = 'black';
      }
    }
  }
};
// ======================================
// 4. EVENTOS
// ======================================

botonGenerar.addEventListener('click', () => {


  mostrarToast("¡Paleta generada!");
  contenidoColumnas();

}
);

cantidadColumnas.addEventListener('change', () => {

  crearColumnas(Number(cantidadColumnas.value));
  contenidoColumnas();

});

// ======================================
// 5. INICIALIZACIÓN
// ======================================

window.addEventListener('load', () => {
  crearColumnas(Number(cantidadColumnas.value));
  contenidoColumnas();
});

# Colorfly Studio – Generador de Paletas Interactivo

**Proyecto del Módulo 1 del curso Full Stack.**

Aplicación web estática e interactiva para generar paletas de colores y conservar las paletas creadas en un historial local.

 **Demo:** https://msileoni96.github.io/ProyectoM1_MauricioSileoni/
 
 **Flujo de la app (GIF):** [Ver demostración](Colorfly-Studio-live.gif)
##  Índice

- [Descripción](#descripción)
- [Funcionalidades](#funcionalidades)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo utilizarlo](#cómo-utilizarlo)
- [Despliegue](#despliegue)
- [Cómo ejecutar Colorfly Studio localmente](#cómo-ejecutar-colorfly-studio-localmente)
- [Decisiones técnicas](#decisiones-técnicas)
- [Uso de IA](#uso-de-ia)
- [Mejoras futuras](#mejoras-futuras)
- [Autor](#autor)


## Descripción

Colorfly Studio permite generar combinaciones de colores aleatorias y personalizarlas según las preferencias del usuario.

El proyecto fue desarrollado para poner en práctica los conocimientos de HTML, CSS y JavaScript, trabajando especialmente con la manipulación del DOM, los eventos y el almacenamiento de datos en el navegador.

[Volver al índice](#índice)

## Funcionalidades

- Generación de paletas de colores aleatorias.
- Selección del tamaño de la paleta.
- Generación de colores en formato HSL o HEX.
- Visualización del código de cada color.
- Bloqueo de colores para conservarlos al generar una nueva paleta.
- Guardado de paletas en un historial local.
- Carga de paletas guardadas.
- Notificaciones visuales (toast) para informar acciones realizadas.
- Adaptación de la interfaz a diferentes tamaños de pantalla.

[Volver al índice](#índice)

## Tecnologías

- **HTML5:** estructura de la aplicación.
- **CSS3:** estilos, diseño y adaptación responsive.
- **JavaScript:** lógica e interactividad.
- **DOM:** creación y modificación dinámica de elementos HTML.
- **LocalStorage:** almacenamiento de las paletas en el navegador.
- **JSON:** conversión y recuperación de los datos almacenados.
- **Git:** control de versiones.
- **GitHub:** alojamiento del repositorio y despliegue.

[Volver al índice](#índice)

## Estructura del proyecto
```
ProyectoM1_MauricioSileoni/
│
├── index.html                            → estructura de la aplicación.
│
├── css/
│   └── styles.css                        → estilos y diseño visual.
│
├── script/
│   └── script.js                         → lógica e interactividad de la aplicación.
│
├── Gemini/
│   ├── Prompts/
│   ├── Respuestas/
│   └── Uso-IA.md                         → documentación sobre el uso de inteligencia artificial.
│
├── img/
│   └── paleta_fondo_transparente.png     → imágenes utilizadas en el proyecto.
│
├── Colorfly Studio live.gif              → demostración del funcionamiento de la aplicación.
│
└── README.md                             → documentación e información general del proyecto.
```
[Volver al índice](#índice)

## Cómo utilizarlo

1. **Generar una paleta:** presionar el botón «Generar» para crear una nueva combinación de colores.
2. **Elegir la cantidad:** seleccionar una paleta de 6, 8 o 9 colores.
3. **Elegir el formato:** seleccionar HSL o HEX.
4. **Bloquear colores:** utilizar el botón del candado para conservar los colores elegidos al generar una nueva paleta.
5. **Guardar una paleta:** presionar el botón de guardar para almacenarla en el historial.
6. **Cargar una paleta:** seleccionar «Cargar» en cualquiera de las paletas guardadas.
7. **Eliminar una paleta:** utilizar el botón «Eliminar» para quitarla del historial.

Las paletas se almacenan en el navegador mediante LocalStorage, por lo que permanecen disponibles al volver a abrir la aplicación en el mismo navegador.

[Volver al índice](#índice)

## Despliegue

El proyecto puede publicarse mediante GitHub Pages.

Para realizar el despliegue:

1. Ingresar al repositorio en GitHub.
2. Ir a **Settings → Pages**.
3. En Source, seleccionar **Deploy from a branch**.
4. Elegir la rama `main` y la carpeta `/ (root)`.
5. Guardar los cambios.

Una vez completado el proceso, GitHub Pages proporcionará una dirección pública para acceder a la aplicación.

[Volver al índice](#índice)

## Cómo ejecutar Colorfly Studio localmente

1. Clonar el repositorio:

   ```
   git clone https://github.com/MSileoni96/ProyectoM1_MauricioSIleoni
   ```

2. Abrir la carpeta del proyecto en Visual Studio Code.

3. Ejecutar el archivo `index.html` directamente en el navegador o utilizar la extensión **Live Server** de VS Code para visualizar la aplicación.

No requiere instalación de dependencias ni configuración adicional.

[Volver al índice](#índice)

## Decisiones técnicas

### Organización del código

El proyecto está dividido en tres archivos principales, separando la estructura, los estilos y la lógica:

- HTML: estructura de la aplicación.
- CSS: diseño y adaptación a diferentes tamaños de pantalla.
- JavaScript: generación de colores e interacciones.

### Generación de colores

Se desarrollaron dos funciones independientes para generar colores aleatorios:

- **HSL:** trabaja con tono, saturación y luminosidad.
- **HEX:** genera códigos hexadecimales utilizando caracteres del sistema hexadecimal.

El formato seleccionado determina cómo se generan y muestran los colores.

### Bloqueo de colores

Se utiliza el atributo `dataset` para identificar si una columna está bloqueada.

Al generar una nueva paleta, JavaScript comprueba ese estado y conserva los colores bloqueados, reemplazando únicamente los demás.

### Contraste de texto

Se calcula la luminosidad de los colores para determinar si el texto debe mostrarse en blanco o negro, buscando mejorar su legibilidad.

### Manipulación del DOM

Las columnas y las paletas guardadas se crean dinámicamente mediante JavaScript, utilizando métodos como `createElement`, `appendChild` y `getElementById`.

Esto permite actualizar la interfaz según las acciones del usuario.

### Almacenamiento de datos

Se utiliza `localStorage` para guardar y recuperar las paletas.

Los datos se convierten a formato JSON mediante `JSON.stringify()` y se recuperan con `JSON.parse()`.

### Notificaciones

Se desarrolló una función reutilizable para mostrar mensajes temporales (toast), informando al usuario sobre determinadas acciones realizadas en la aplicación.

[Volver al índice](#índice)

## Uso de IA

Durante el desarrollo se utilizó inteligencia artificial como herramienta de apoyo para el aprendizaje y la resolución de problemas.

Se empleó principalmente para:

- Comprender conceptos de JavaScript.
- Analizar errores y buscar posibles soluciones.
- Revisar la lógica de las funciones.
- Mejorar la organización y legibilidad del código.
- Resolver dudas sobre JavaScript y CSS.

La implementación y comprensión de las funcionalidades se trabajaron de manera progresiva, utilizando la IA como apoyo para aprender y no solamente para obtener código.

Puedes consultarlo aquí: [Uso-IA](Gemini/Uso-IA.md)

[Volver al índice](#índice)

# Mejoras futuras:

Ampliar la cantidad de colores generados, iniciando en 2 y terminando en 10. 

Generar paletas por tonos, tener opciones como "Tono oscuro", "Tono claro", "Tonos brillosos". Donde el usuario pueda elegir generar una paleta con base en las preferencias que busca, y no solamente random.

Arreglar el bug que, al bloquear una columna en la posición 7, 8 o 9 y luego seleccionar el tamaño 6 esos colores desaparecen.

Arreglar el bug que al bloquear una columna y seleccionar un nuevo formato desaparece la información.

Agregar botón para compartir la paleta directamente a diferentes redes sociales o contactos.

[Volver al índice](#índice)

## Autor

**Mauricio Sileoni**

[GitHub](https://github.com/MSileoni96/ProyectoM1_MauricioSileoni)

[Correo electrónico](mailto:mauriisileoni@gmail.com)

[Volver al índice](#índice)
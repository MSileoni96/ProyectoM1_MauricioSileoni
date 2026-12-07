# Documentación y uso de la IA
## Proyecto integrador M1.

Cursante: Mauricio Sileoni.

Año: Diciembre 2026.

Proyecto realizado: [Generador de paleta de colores](https://msileoni96.github.io/ProyectoM1_MauricioSileoni/)

IA utilizada: Gemini.


[Volver a README](/README.md)
-
### Inicio fundamental de uso de IA.
El proyecto tiene dos partes marcadas, al inicio se empezó generando poco a poco, con consultas específicas en errores o que elemento debía investigar para llevar a cabo tal acción. Venía por buen camino (o eso pensaba), pero pasando la mitad del proyecto decidí depurar y reorganizar el código y me di cuenta de que lo que estaba generando no me iba a dejar completar el desafío, no tenía buen final. Ahí es cuando decidí rehacer mi código y para que no vuelva a pasar lo mismo me apoye en la IA para que sea mi guía.

##  Índice

- [1-Inicio](#inicio)
- [2-Revisión de código inicial de generación de columnas](#revisión-de-código-inicial-de-generación-de-columnas)
- [3-Recomendación de para generar colores](#recomendación-de-para-generar-colores)
- [4-Bug al hacer click sobre texto](#bug-al-hacer-click-sobre-texto)
- [5-Bug con candados bloqueados](#bug-con-candados-bloqueados)
- [6-Aprender a usar localStorage](#aprender-a-usar-localstorage)
- [7-Función para eliminar una paleta guardada](#función-para-eliminar-una-paleta-guardada)
- [8-Recomendación de estilos de colores en CSS para una web más armoniosa](#recomendación-de-estilos-de-colores-en-css-para-una-web-más-armoniosa)
- [9-Mejoras futuras](#mejoras-futuras)
- [10-Análisis crítico](#análisis-critico)

## Inicio

* **Objetivo**: Dar el contexto de lo que estaba pasando y lo que quería realizar. Le pasé mi HTML depurado para entender la situacion.

* **Prompt:** [Prompt 1](Prompts/Prompt-1.png)

>Estoy dando mis primeros pasos en el desarrollo web. He modificado mi HTML y quiero que me ayudes a reorganizar mi JavaScript desde cero. Quiero que funciones como un instructor, donde me guíes en los momentos en que esté en blanco y sumamente estricto; no me muestres código. Ayúdame a usar la lógica para llegar con el resultado. No quiero hacer cosas avanzadas ni usar funciones desconocidas para realizar menos líneas. Ante una duda, recomiéndame opciones para elegir qué camino tomar.
>
>Lo que necesito generar es una paleta de colores interactiva, que se activa al hacer click en "generar".
>
>Crear microfeedback visible al hacer el click en general.
>
>Quiero crear las columnas mediante un número que me da el selector de tamaño (6, 8 o 9) principalmente.
>
>Dentro de esa columna mostrar:
>
>Color (HEX o HSL según lo indique el usuario mediante las opciones).
>
>El nombre de formato también en base al formato (#FFFFFF o hsl(0, 0%, 0%).
>
>Voy a ir empezando con las primeras líneas y cuando esté bloqueado, me explicas qué métodos debería aplicar.
>
>Te dejo mi archivo HTML para sincronizarlo con nombres y así entiendes a la perfección por dónde va el camino.


* **Respuesta:** 
![alt text](Respuestas/Respuesta-1.png)
![alt text](Respuestas/Respuesta-2.png)

* **Decisión:** Entender el modo de trabajo que me propone e ir avanzando de a poco.

* **Prompt de confirmación:**
```
Debería enlazar el botón generar; entonces, al hacer clic, genera el microfeedback (opción b).
```
[Volver al índice](#índice)

## Revisión de código inicial de generación de columnas

* **Prompt:** [Prompt 2](Prompts/Prompt-2.png)

>Okey, ya está listo. Ahora quiero empezar con la generación de las columnas. Empecé con este cogido, y quería comprobar su funcionamiento.

* **Respuesta:** 

![alt text](Respuestas/Respuesta-3.png)
![alt text](Respuestas/Respuesta-4.png)

* **Decisión:** Comprobar el correcto funcionamiento con la recomendación dada y encarar el próximo paso.

[Volver al índice](#índice)

## Recomendación de para generar colores

* **Prompt:** [Prompt 3](Prompts/Prompt-3.png)

>Todo está andando; recomiéndame las mejores opciones para la generación de colores. Deben ser random y no debe haber tonos muy similares en la misma paleta.

>Actualmente, ya tengo creadas las funciones para el número random y los colores, pero le debería agregar la condición si son tonos parecidos. Ahora te paso las funciones para que las analices.
>
>Después tengo una consulta: ¿cada color lo debo guardar en una variable externa? O puedo agregarle el color directamente con el uso de forEach?

* **Respuesta:** 

![alt text](Respuestas/Respuesta-5.png)
![alt text](Respuestas/Respuesta-6.png)
![alt text](Respuestas/Respuesta-7.png)

* **Decisión:** Implementar array y bucle while, reintentando cambiar el color hasta un determinado número de intentos para que no se cree un bucle infinito.

[Volver al índice](#índice)

## Bug al hacer click sobre texto

* **Prompt:** [Prompt 4](Prompts/Prompt-4.png)


>Estoy notando un problema y quería que me ayudaras a solucionarlo. En la sección del tamaño de paleta y cambiar formato.
>
>Al realizar click sobre los textos de cada uno, "Elegir tamaño" y "Elegir formato" se abre el menú con las opciones.
> 
>Cuando yo quisiera que el click lo tome solamente cuando selecciono la opción.
>  
>Recomiéndame cómo poder solucionarlo sin darme detalles de código; recordemos que estoy empezando y quiero entender lo que hago. 

* **Respuesta:** 

![alt text](Respuestas/Respuesta-8.png)

* **Decisión:** Separar el texto del select y crearlo en un párrafo. Así no interfiere al hacer click.

[Volver al índice](#índice)

## Bug con candados bloqueados

 * **Prompt:** [Prompt 5](Prompts/Prompt-5.png)
 
 >Actualmente tengo un problema que no encuentro cómo corregirlo. Cuando bloqueo una columna, al cambiar el selector de tamaño, esa columna desaparece. ¿Cuándo debería quedar porque está bloqueada? Ejemplo: bloqueo la columna 2, selecciono una nueva cantidad de columnas y se crea todo de nuevo desde 0. Creo que el problema está con el innerHTML, pero no lo logro descifrar.
 Te dejo el archivo JS para que lo revises y me comentes qué decisiones puedo tomar para solucionarlo.

* **Respuesta:** 
![alt text](Respuestas/Respuesta-9.png)

* **Decisión:** Al entender el comportamiento decidí crear dos funciones, una donde guardar las columnas bloqueadas y otra que vuelve a cargarlas.

[Volver al índice](#índice)

## Aprender a usar localStorage

* **Prompt:** [Prompt 6](Prompts/Prompt-6.png)

>Bien, mi proyecto ya está prácticamente listo. Quería consultarte cómo lograr para guardar paletas en localStorage. Quisieras que me comentes qué métodos existen y cuáles me recomiendas. Explícame cada método sin ayudas de código, así lo puedo llevar a cabo; recuerda siempre que estoy aprendiendo y quiero entender lo que hago.

* **Respuesta:** 

![alt text](Respuestas/Respuesta-10.png)
![alt text](Respuestas/Respuesta-11.png)

* **Prompt:** [Prompt 7](Prompts/Prompt-7.png)

>Explícame un poco mejor, al menos por dónde empezar a realizar todo esto. Todavía no he escrito nada.

* **Respuesta:** 
![alt text](Respuestas/Respuesta-12.png)

* **Decisión:** Después de buscar información más certera del uso de localStorage mediante MDN pude empezar a realizar las funciones. Me ayudo como guia para saber qué pasos tomar antes de avanzar.

[Volver al índice](#índice)

## Función para eliminar una paleta guardada

* **Prompt:** [Prompt 8](Prompts/Prompt-8.png)

>Las columnas ya las puedo crear con sus colores. Ahora quisiera saber cómo llevar a cabo la función de eliminar una paleta y la de volver a cargar una guardada en la paleta principal. En eliminar, pienso en traer la paleta guardada y volver a cargarla sin el índice indicado. Pero la de cargar no le estoy encontrando la vuelta.

* **Respuesta:**
![alt text](Respuestas/Respuesta-13.png)
![alt text](Respuestas/Respuesta-14.png)

* **Decisión:** Me fue de gran ayuda la guía para llevar a cabo la función, separando por partes las tareas a realizar. Prueba y error hasta llegar al funcionamiento.

[Volver al índice](#índice)

## Recomendación de estilos de colores en CSS para una web más armoniosa

* **Prompt:** [Prompt 9](Prompts/Prompt-9.png)

>Bien, ya casi todo terminado. Quisiera pasarte mi HTML y CSS para que me ayudes a encontrar los colores ideales para mi página. Quiero que sea algo armonioso y profesional. Sin perder el toque divertido de la generación de paletas. El único color que no quiero cambiar es el del título. Además, te paso el HTML para que entiendas cómo está armada la página. Muéstrame 3 o 4 modelos diferentes para poder elegir.


* **Respuesta:**
![alt text](Respuestas/Respuesta-15.png)
![alt text](Respuestas/Respuesta-16.png)

* **Decisión:** Luego de iterar 3 veces pidiendo nuevos formatos decido quedarme por el primero.

[Volver al índice](#índice)

# Mejoras futuras:

Ampliar la cantidad de colores generados, iniciando en 2 y terminando en 10. 

Generar paletas por tonos, tener opciones como "Tono oscuro", "Tono claro", "Tonos brillosos". Donde el usuario pueda elegir generar una paleta con base en las preferencias que busca, y no solamente random.

Arreglar el bug que, al bloquear una columna en la posición 7, 8 o 9 y luego seleccionar el tamaño 6 esos colores desaparecen.

Arreglar el bug que al bloquear una columna y seleccionar un nuevo formato desaparece la información.

Agregar botón para compartir la paleta directamente a diferentes redes sociales o contactos.

[Volver al índice](#índice)

# Análisis critico:

El uso de la IA fue fundamental para el proyecto, utilizada principalmente para aprender, acompañándome al lado en los momentos donde tenía dudas. 
Siempre buscando priorizar el entender que hacía y porque lo hacía. Es una gran ayuda tener un apoyo para no sentirte abrumado al encontrar problemas, siempre y cuando se la sepa utilizar y llamar. 

El proyecto te enseña a interactuar con la IA como un compañero, pero siempre entendiendo sus limitaciones y problemas.

Seguramente va a cambiar la forma en que la trate de ahora en más, utilizándola con más conciencia y eficacia.

[Volver al índice](#índice)
# Trabajo Semana 13 - Validación de formularios, integridad de datos y UX

## Datos generales

- **Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román Cardona
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Actividad:** Taller práctico de validación de formularios, integridad de datos y UX
- **Proyecto:** Registro inteligente de talleres comunitarios

---

## Introducción

Este trabajo desarrolla un taller práctico de formularios web enfocado en validación, integridad de datos y experiencia de usuario. El proyecto fue analizado, mejorado y documentado para cumplir con las actividades solicitadas al estudiante: probar el formulario, modificar el código, registrar evidencias, responder preguntas técnicas, elaborar bitácora, construir una matriz de pruebas y presentar una reflexión final.

La solución incluye mejoras reales en HTML, CSS y JavaScript, además de un backend de referencia académico para demostrar que las validaciones importantes deben repetirse en servidor en una aplicación profesional.

---

# Actividades completas del estudiante - Semana 13

## Actividad 1 - Observar y probar antes de programar

### Objetivo

Comprender cómo responde un formulario cuando recibe datos correctos e incorrectos, observando los mensajes de validación, los campos obligatorios y la forma en que el sistema ayuda al usuario a corregir.

### Desarrollo

Se abrió `index.html` en el navegador y se realizaron pruebas con el formulario vacío, nombre incompleto, edad menor a la permitida, celular con letras, correo sin formato válido, taller sin seleccionar, casilla de confirmación sin marcar y registro completo con datos correctos.

### Preguntas

#### 1. ¿Qué errores aparecieron?

Aparecieron errores en los campos obligatorios y en los datos que no cumplían las reglas. El sistema mostró errores cuando se dejó el formulario vacío, cuando el nombre era demasiado corto o tenía números, cuando la edad era menor a 13, cuando el celular tenía letras o no cumplía 10 dígitos, cuando el correo no tenía formato válido, cuando no se seleccionó taller, modalidad u horario, y cuando no se marcó la confirmación.

También se observaron errores al intentar guardar datos duplicados y al superar el cupo permitido por un taller.

#### 2. ¿Qué mensaje fue más claro?

El mensaje más claro fue el del celular, porque explica exactamente que debe tener 10 dígitos, iniciar por 3 y no contener letras, espacios ni símbolos. Este tipo de mensaje ayuda al usuario a corregir sin tener que adivinar.

#### 3. ¿Qué mensaje mejorarías?

Mejoraría cualquier mensaje que solo diga que el dato es inválido sin explicar el formato esperado. En un formulario profesional, cada error debe indicar el problema y la solución. Por ejemplo, no basta con decir “correo inválido”; es mejor indicar “El correo debe tener un formato válido. Ejemplo: nombre@dominio.com”.

#### 4. ¿Qué dato inválido podría causar más problemas en un sistema real?

El correo y el celular podrían causar muchos problemas porque se usan para contactar al participante, enviar confirmaciones o recuperar información. También el documento es crítico porque permite evitar duplicados e identificar a una persona. Si estos datos quedan mal guardados, el sistema pierde confiabilidad.

#### 5. ¿El formulario ayuda al usuario a corregir o solo le dice que está mal?

El formulario ayuda al usuario a corregir porque muestra mensajes debajo de cada campo, marca visualmente los campos inválidos, enfoca el primer error y explica qué formato se espera. No se limita a decir que algo está mal, sino que orienta la corrección.

### Producto de la Actividad 1

La matriz de pruebas fue completada en `evidencias/MATRIZ_PRUEBAS.md` con más de cinco casos. Incluye pruebas de campos vacíos, datos inválidos, datos incoherentes, duplicados, cupos, exportación y registro correcto.

---

## Actividad 2 - Modificar el código y registrar cambios

### Objetivo

Intervenir el proyecto para mejorar una validación, mejorar la experiencia visual y modificar datos o estructura del sistema.

### Cambios realizados

#### 1. Qué archivo modificaste

Se modificaron los siguientes archivos:

- `index.html`
- `css/styles.css`
- `js/data.js`
- `js/validators.js`
- `js/storage.js`
- `js/ui.js`
- `js/app.js`
- `backend_referencia/validacion_servidor.py`
- Archivos de evidencias en la carpeta `evidencias/`

#### 2. Qué línea o bloque cambiaste

En `js/validators.js` se cambió el bloque completo de validación. Se reforzaron las reglas para nombre, documento, edad, celular, correo, municipio, taller, modalidad, horario, observaciones, confirmación, duplicados y cupos.

En `css/styles.css` se agregaron mejoras visuales al final del archivo: fondo más profesional, tarjetas con efecto de vidrio, estados de validación más claros, mensajes de error con mejor contraste, botones más pulidos, tabla más legible y responsive mejorado.

En `js/data.js` se agregaron cupos por taller, un nuevo taller de ciberseguridad básica, más municipios sugeridos, modalidades centralizadas y mensajes más claros.

En `index.html` se mejoraron textos de ayuda, se agregaron columnas a la tabla y se incluyó una sección de controles profesionales incorporados.

En `js/app.js` se mejoró la exportación para evitar descargar archivos vacíos cuando no existen registros guardados.

En `backend_referencia/validacion_servidor.py` se agregó una referencia de validación backend para demostrar cómo se repetirían las reglas en servidor.

#### 3. Qué esperabas que ocurriera

Esperaba que el formulario rechazara mejor los datos incorrectos, que los mensajes fueran más claros, que la tabla mostrara información más completa, que el diseño se viera más profesional y que el sistema explicara mejor qué debía corregir el usuario.

También esperaba que el proyecto cumpliera con los retos del taller: mejorar validación, mejorar UX, modificar datos o estructura, documentar pruebas y explicar por qué las validaciones deben repetirse en backend.

#### 4. Qué ocurrió realmente

El formulario quedó más estricto y profesional. Al ingresar datos incorrectos, el sistema mostró mensajes específicos y bloqueó el envío. Al ingresar datos correctos, permitió guardar el registro, actualizar estadísticas, filtrar información y exportar datos.

La interfaz visual quedó más ordenada y atractiva. Los errores se identifican con mayor facilidad, los botones tienen mejor presentación, las tarjetas se ven más modernas y la tabla muestra más información.

Además, el proyecto quedó documentado con matriz de pruebas, bitácora, informe final, investigación, mapa conceptual y backend de referencia.

#### 5. Qué aprendiste

Aprendí que modificar un formulario no consiste solo en cambiar colores o agregar campos. Una mejora real debe tener reglas claras, pruebas, mensajes útiles, estructura organizada y documentación.

También aprendí que la validación debe pensarse desde la experiencia del usuario y desde la seguridad del sistema. El frontend ayuda al usuario, pero el backend debe proteger la información antes de guardarla en una aplicación real.

---

## Actividad 3 - Investigar y argumentar

### Objetivo

Comprender por qué la validación de formularios es importante en proyectos reales de software.

### Resumen de la investigación

Validar un formulario significa revisar si los datos ingresados cumplen las reglas necesarias antes de guardarlos. Esto protege la integridad de datos, mejora la UX y reduce errores en el sistema.

La integridad de datos permite que la información sea confiable, completa, coherente y útil. Si un sistema guarda datos inválidos, luego puede generar reportes incorrectos, duplicados o problemas de contacto con usuarios.

Un dato vacío es un campo obligatorio sin diligenciar. Un dato inválido tiene formato incorrecto. Un dato incoherente tiene formato posible, pero no tiene sentido según las reglas del sistema.

Los mensajes de error deben ser claros porque el usuario necesita saber qué corregir. Una buena UX en formularios se logra con campos ordenados, instrucciones claras, mensajes útiles, accesibilidad y diseño responsive.

Validar solo con JavaScript no es suficiente porque el usuario puede manipular el navegador. Por eso, en una aplicación real, las reglas importantes deben repetirse en el backend.

### Producto de la Actividad 3

La investigación completa y el mapa conceptual se encuentran en:

`evidencias/INVESTIGACION_Y_MAPA_CONCEPTUAL.md`

---

## Actividad 4 - Entrega final y reflexión

### Qué se entrega

Se entrega un proyecto completo con:

- Código frontend mejorado.
- Validaciones reforzadas.
- Interfaz más profesional.
- Backend de referencia académico.
- Matriz de pruebas completa.
- Bitácora diligenciada.
- Informe final.
- Investigación y mapa conceptual.
- Pruebas de sintaxis ejecutadas.
- Evidencias sugeridas para capturas.

### Reflexión final

Esta actividad permitió entender que un formulario web debe diseñarse pensando en la calidad de los datos y en la facilidad de uso. Un sistema puede tener buena apariencia, pero si guarda datos incorrectos, pierde valor.

También aprendí que las pruebas son necesarias antes y después de modificar el código. Probar con datos vacíos, inválidos, incoherentes, duplicados y válidos ayuda a encontrar errores reales.

Finalmente, comprendí que una aplicación profesional debe tener validaciones tanto en frontend como en backend. El frontend mejora la experiencia del usuario, pero el backend protege realmente el sistema y la base de datos.


---

# Bitácora de aprendizaje - Semana 13

## Datos generales

- Nombre: Juan Esteban Rendón Arroyave y Jerónimo Román Cardona
- Fecha: 28/05/2026
- Actividad: Taller práctico de validación de formularios, integridad de datos y UX
- Proyecto: Registro inteligente de talleres comunitarios

## 1. Exploración inicial

El propósito del proyecto es construir y mejorar un formulario web de inscripción a talleres comunitarios. El formulario permite registrar participantes, validar sus datos, evitar información incorrecta o duplicada, guardar registros en el navegador, mostrar estadísticas y exportar la información en archivos JSON o CSV.

Entendí que el proyecto no solo busca que el formulario se vea bien, sino que funcione correctamente y ayude al usuario a corregir los errores. La actividad también demuestra que la integridad de datos es importante porque un sistema puede perder utilidad si guarda nombres incompletos, correos inválidos, celulares mal escritos o registros duplicados.

## 2. Archivos revisados

| Archivo | Lo revisé | Qué entendí |
|---|---|---|
| `index.html` | Sí | Contiene la estructura principal de la página, el formulario, los campos, botones, tabla, panel de resumen y secciones informativas. |
| `css/styles.css` | Sí | Controla el diseño visual, los colores, la distribución, los botones, los estados de error, los estados válidos y la adaptación responsive. |
| `js/data.js` | Sí | Contiene los datos base de la aplicación: talleres, horarios, municipios sugeridos, ejemplos de prueba y mensajes generales. |
| `js/validators.js` | Sí | Contiene las reglas de validación para revisar nombre, documento, edad, celular, correo, municipio, taller, modalidad, horario, observaciones, términos, duplicados y cupos. |
| `js/storage.js` | Sí | Maneja el almacenamiento de registros en `localStorage`, la eliminación de registros y la exportación en JSON y CSV. |
| `js/ui.js` | Sí | Renderiza mensajes, tabla, estadísticas, resumen en vivo, barra de progreso y notificaciones visuales. |
| `js/app.js` | Sí | Coordina el funcionamiento general: eventos del formulario, envío, validación, guardado, búsqueda, eliminación y exportación. |

## 3. Cambios realizados

| Cambio | Archivo | Por qué lo hice | Cómo lo probé |
|---|---|---|---|
| Validación más estricta del nombre completo | `js/validators.js` | Para evitar nombres incompletos, nombres con números o símbolos extraños. | Probé valores como `Ana`, `Ana 123` y un nombre completo válido. |
| Validación reforzada del documento | `js/validators.js` | Para impedir letras, documentos demasiado cortos y documentos formados por el mismo dígito repetido. | Probé `12A`, `123`, `111111` y `1023456789`. |
| Validación mejorada del celular | `js/validators.js` | Para exigir 10 dígitos, solo números e inicio por 3. | Probé `300abc`, `300123`, `2001234567` y `3001234567`. |
| Validación mejorada del correo | `js/validators.js` | Para rechazar correos sin arroba, con espacios o con puntos consecutivos. | Probé `correo.com`, `ana..perez@correo.com` y `ana.perez@correo.edu.co`. |
| Validación del municipio sin símbolos extraños | `js/validators.js` | Para evitar ubicaciones vacías, demasiado cortas o con caracteres que no sirven para el registro. | Probé `A`, `Medellín@@` y `El Progreso`. |
| Control local de cupos por taller | `js/data.js` y `js/validators.js` | Para evitar sobreinscripciones en un taller cuando se alcanza su capacidad. | Guardé registros en un mismo taller hasta validar el bloqueo por cupo máximo. |
| Nuevo taller de ciberseguridad básica | `js/data.js` | Para cumplir la mejora de datos o estructura y ampliar las opciones disponibles. | Verifiqué que apareciera en el selector de talleres. |
| Mejora visual del formulario y estados de error | `css/styles.css` | Para mejorar la UX, el contraste, la legibilidad y la apariencia profesional. | Probé campos válidos e inválidos y revisé los colores, bordes y mensajes. |
| Tabla con correo y horario | `index.html` y `js/ui.js` | Para que los registros guardados muestren información más completa. | Guardé un registro válido y revisé la tabla. |
| Exportación protegida si no hay registros | `js/app.js` | Para evitar descargar archivos vacíos sin explicación. | Probé exportar JSON y CSV antes de guardar datos. |
| Backend de referencia | `backend_referencia/validacion_servidor.py` | Para explicar que en una aplicación real las validaciones deben repetirse en servidor. | Ejecuté el archivo con Python y confirmé que valida un caso de prueba. |

## 4. Errores encontrados

| Error | Posible causa | Solución aplicada |
|---|---|---|
| El formulario podía aceptar datos con poca calidad si solo cumplían reglas básicas. | Algunas reglas iniciales revisaban formato, pero no todos los casos incoherentes. | Se agregaron validaciones más estrictas para nombres, documento, correo, municipio y celular. |
| El usuario podía intentar exportar sin registros guardados. | Los botones de exportación no verificaban si existían datos. | Se agregó una validación previa para mostrar un mensaje claro si no hay registros. |
| La tabla no mostraba todos los datos útiles del registro. | La estructura inicial era más resumida. | Se agregaron columnas de correo y horario para mejorar la revisión de los registros. |
| El proyecto no tenía backend real. | El taller original es una aplicación estática con `localStorage`. | Se agregó una carpeta `backend_referencia` para demostrar validación del lado del servidor. |
| Algunos mensajes podían ser más específicos. | Los mensajes generales no siempre explicaban cómo corregir el dato. | Se reescribieron mensajes para indicar el formato esperado. |

## 5. Reflexión final

### ¿Qué aprendiste sobre validación de formularios?

Aprendí que validar un formulario significa revisar que cada dato sea completo, correcto y coherente antes de guardarlo. También entendí que una validación útil no solo debe bloquear errores, sino explicar cómo corregirlos. Por ejemplo, es mejor decir que el celular debe tener 10 dígitos e iniciar por 3, en lugar de mostrar un mensaje general como “dato inválido”.

### ¿Qué aprendiste sobre integridad de datos?

Aprendí que la integridad de datos permite que la información guardada sea confiable y útil. Si un sistema acepta correos mal escritos, documentos repetidos o números falsos, después puede generar reportes incorrectos o impedir que se contacte correctamente a una persona. La integridad de datos depende de reglas claras, normalización y pruebas.

### ¿Qué aprendiste sobre experiencia de usuario UX?

Aprendí que la UX se relaciona con la facilidad con la que una persona usa el formulario. Una buena experiencia de usuario incluye campos ordenados, mensajes claros, colores legibles, botones visibles, enfoque en el primer error y retroalimentación inmediata. Esto reduce la frustración y ayuda a completar el proceso correctamente.


---

# Actividad 3 - Investigación y mapa conceptual

## Objetivo

Comprender por qué la validación de formularios es importante en proyectos reales de software y cómo se relaciona con la integridad de datos, la experiencia de usuario, el backend y la seguridad básica.

## Investigación

### 1. ¿Qué es validar un formulario?

Validar un formulario es revisar que la información ingresada por el usuario sea correcta, completa y coherente antes de enviarla o guardarla. Esto significa comprobar si los campos obligatorios están llenos, si los datos cumplen el formato esperado y si tienen sentido dentro de las reglas del sistema.

Por ejemplo, un correo debe tener una estructura válida, un celular debe tener solo números y una edad debe estar dentro del rango permitido.

### 2. ¿Qué es la integridad de datos?

La integridad de datos es la condición que permite confiar en la información almacenada por un sistema. Un dato íntegro es correcto, completo, coherente y útil para ser consultado o procesado.

Si un sistema guarda correos mal escritos, documentos duplicados o edades incoherentes, pierde calidad de información. Por eso, la integridad de datos depende de validaciones, normalización, reglas de negocio y pruebas.

### 3. ¿Qué diferencia hay entre dato vacío, dato inválido y dato incoherente?

Un dato vacío es un campo obligatorio que el usuario deja sin diligenciar. Por ejemplo, no escribir el nombre.

Un dato inválido es un valor escrito, pero con formato incorrecto. Por ejemplo, escribir `correo.com` en un campo de correo o `300abc` en un campo de celular.

Un dato incoherente es un dato que puede tener formato correcto, pero no tiene sentido para las reglas del sistema. Por ejemplo, una edad de 10 años si el taller exige mínimo 13, o intentar inscribirse a un taller que ya no tiene cupos.

### 4. ¿Por qué un mensaje de error debe ser claro?

Un mensaje de error debe ser claro porque el usuario necesita saber qué ocurrió y cómo corregirlo. Un mensaje como “Error” no ayuda, mientras que un mensaje como “El celular debe tener 10 dígitos e iniciar por 3” orienta al usuario.

Los mensajes claros reducen confusión, evitan intentos repetidos y mejoran la experiencia de uso del formulario.

### 5. ¿Qué es UX y cómo se relaciona con los formularios?

UX significa experiencia de usuario. Se refiere a qué tan fácil, clara y agradable es la interacción de una persona con una aplicación.

En los formularios, la UX se relaciona con la organización de los campos, la claridad de las instrucciones, el diseño visual, los mensajes de error, la accesibilidad y la facilidad para corregir datos. Un formulario con buena UX ayuda al usuario a completar el proceso sin frustración.

### 6. ¿Por qué validar solo con JavaScript no es suficiente en una aplicación real?

Validar solo con JavaScript no es suficiente porque JavaScript se ejecuta en el navegador del usuario. Una persona puede desactivar JavaScript, modificar el código o enviar datos directamente al servidor sin pasar por el formulario.

Por eso, en aplicaciones reales se valida en dos partes: en el frontend para ayudar al usuario y en el backend para proteger el sistema antes de guardar información en la base de datos.

### 7. ¿Qué validaciones deberían repetirse en el servidor o backend?

En el backend deberían repetirse las validaciones más importantes:

- Campos obligatorios.
- Formato de correo.
- Documento numérico y con longitud válida.
- Edad dentro del rango permitido.
- Celular con formato correcto.
- Municipio sin símbolos peligrosos.
- Taller existente.
- Cupo disponible.
- Modalidad y horario válidos.
- Confirmación obligatoria.
- Rechazo de duplicados por documento, correo o celular.
- Limpieza de texto para evitar código malicioso.

Estas reglas deben repetirse porque el backend es la última defensa antes de guardar los datos.

### 8. ¿Qué riesgos existen si se guardan datos sin validar?

Si se guardan datos sin validar, el sistema puede llenarse de información falsa, incompleta, repetida o peligrosa. Esto puede causar reportes incorrectos, fallos de comunicación, registros duplicados, pérdida de confianza y problemas de seguridad.

También pueden existir riesgos como almacenar código malicioso, permitir sobreinscripciones, dañar estadísticas o tomar decisiones equivocadas con información de mala calidad.

## Preguntas técnicas complementarias

### 1. ¿Qué diferencia hay entre validación del lado del cliente y validación del lado del servidor?

La validación del lado del cliente ocurre en el navegador, antes de enviar los datos. Sirve para orientar al usuario rápidamente. La validación del lado del servidor ocurre en el backend, antes de guardar o procesar la información. Sirve para proteger el sistema.

### 2. ¿Por qué no es suficiente validar solo con HTML?

HTML permite reglas básicas como `required`, `type="email"` o `min`, pero no cubre todas las reglas de negocio. Además, estas reglas pueden ser manipuladas desde el navegador. Por eso se necesita JavaScript para mejorar la experiencia y backend para proteger el sistema.

### 3. ¿Para qué sirve `localStorage`?

`localStorage` sirve para guardar información en el navegador del usuario. En este proyecto se usa para conservar registros de prueba sin usar una base de datos real.

### 4. ¿Qué riesgos tiene guardar información sensible en `localStorage`?

`localStorage` no debe usarse para información sensible porque los datos quedan en el navegador y pueden ser consultados por scripts si la página tiene problemas de seguridad. En aplicaciones reales, los datos sensibles deben protegerse desde el backend y la base de datos.

### 5. ¿Qué es una expresión regular?

Una expresión regular es un patrón utilizado para revisar si un texto cumple una estructura específica. Por ejemplo, se puede usar para verificar si un correo tiene arroba, dominio y extensión.

### 6. ¿Qué significa UX?

UX significa experiencia de usuario. Es la forma en que una persona percibe y utiliza una aplicación. Una buena UX hace que el sistema sea claro, accesible y fácil de usar.

### 7. ¿Qué es accesibilidad web?

La accesibilidad web busca que una página pueda ser utilizada por la mayor cantidad de personas posible, incluyendo personas con discapacidad visual, motora o cognitiva. En formularios, esto implica usar etiquetas, mensajes claros, contraste adecuado y navegación con teclado.

### 8. ¿Por qué los mensajes de error deben ser claros?

Porque permiten que el usuario entienda el problema y pueda corregirlo sin adivinar. Un buen mensaje indica qué dato está mal y qué formato se espera.

### 9. ¿Qué es una prueba manual de software?

Una prueba manual de software consiste en usar la aplicación como lo haría una persona real para comprobar si funciona correctamente. En este taller, se probaron datos válidos, inválidos, vacíos, duplicados e incoherentes.

### 10. ¿Qué significa depurar código?

Depurar código significa revisar, encontrar y corregir errores en un programa. Puede hacerse observando mensajes en consola, probando casos específicos y analizando el comportamiento de la aplicación.

## Mini investigación aplicada

Se tomó como referencia un formulario real de inscripción o contacto. Normalmente este tipo de formularios solicita nombre, documento, celular, correo, ciudad, selección de servicio o programa y aceptación de términos.

Las validaciones más comunes son campos obligatorios, formato de correo, números en campos telefónicos y selección obligatoria de opciones. Sin embargo, muchos formularios podrían mejorar sus mensajes de error, porque a veces solo indican que un campo está mal sin explicar cómo corregirlo.

En un formulario real, los datos que podrían quedar mal si no se validan son el correo, celular, documento, edad y selección del programa. Si estos datos se guardan incorrectamente, el sistema puede perder contacto con el usuario o generar registros duplicados.

## Mapa conceptual textual

```text
Formulario web
│
├── Validación
│   ├── Revisa campos obligatorios
│   ├── Revisa formato correcto
│   ├── Revisa rangos permitidos
│   ├── Revisa duplicados
│   └── Revisa coherencia del dato
│
├── Integridad de datos
│   ├── Datos completos
│   ├── Datos confiables
│   ├── Datos no repetidos
│   └── Datos útiles para reportes
│
├── UX
│   ├── Interfaz clara
│   ├── Mensajes de error útiles
│   ├── Campos organizados
│   ├── Enfoque del primer error
│   └── Diseño responsive
│
├── Pruebas
│   ├── Datos vacíos
│   ├── Datos inválidos
│   ├── Datos incoherentes
│   ├── Datos duplicados
│   └── Datos correctos
│
├── Backend
│   ├── Repite validaciones importantes
│   ├── Protege la base de datos
│   ├── Controla reglas reales
│   └── Evita manipulación del navegador
│
└── Seguridad básica
    ├── Evita datos maliciosos
    ├── Reduce errores del sistema
    ├── Protege información
    └── Mejora la confiabilidad
```

## Conclusión

La validación de formularios es fundamental porque protege la calidad de la información y mejora la experiencia del usuario. Un formulario profesional debe rechazar datos incorrectos, explicar cómo corregirlos y evitar que el sistema guarde información poco confiable.

También se concluye que JavaScript ayuda mucho en el frontend, pero no reemplaza la validación del backend. En un sistema real, ambas capas deben trabajar juntas para lograr seguridad, integridad de datos y una experiencia de usuario clara.


---

# Informe final de entrega - Semana 13

## 1. Descripción del proyecto

El proyecto consiste en una aplicación web llamada **Registro inteligente de talleres comunitarios**. Su función principal es permitir la inscripción de participantes a diferentes talleres, validando la información antes de guardarla en el navegador mediante `localStorage`.

La aplicación permite registrar nombre completo, documento, edad, celular, correo, municipio o vereda, taller de interés, modalidad, horario preferido, observaciones y confirmación de uso académico de los datos. Además, muestra los registros en una tabla, calcula estadísticas, permite filtrar información, eliminar registros y exportar datos en formato JSON o CSV.

Este trabajo se relaciona con la validación de formularios, la integridad de datos, la experiencia de usuario y la necesidad de repetir validaciones importantes en backend en aplicaciones reales.

## 2. Cambios realizados

| Cambio | Archivo modificado | Explicación técnica |
|---|---|---|
| Validación avanzada de datos personales | `js/validators.js` | Se reforzaron las reglas para nombre, documento, edad, celular, correo y municipio. Ahora el sistema rechaza números en nombres, documentos repetitivos, correos con estructura incorrecta, celulares inválidos y municipios con símbolos extraños. |
| Control de duplicados y cupos | `js/validators.js` y `js/data.js` | Se mantiene el rechazo de registros duplicados por documento, celular o correo, y se agregó control local de cupos por taller usando la propiedad `capacity`. |
| Mejora de opciones del sistema | `js/data.js` | Se agregó el taller “Ciberseguridad básica para jóvenes”, más municipios sugeridos y mensajes más claros para el usuario. |
| Mejora visual y responsive | `css/styles.css` | Se agregaron estilos más profesionales, contraste mejorado, estados visuales más claros para campos válidos e inválidos, mejores tarjetas, sombras, efectos y adaptación móvil. |
| Tabla de registros más completa | `index.html` y `js/ui.js` | Se agregaron columnas para correo y horario, lo que permite revisar mejor la información guardada. |
| Exportación protegida | `js/app.js` | Se agregó una validación para evitar exportar archivos vacíos cuando no hay registros guardados. |
| Backend académico de referencia | `backend_referencia/validacion_servidor.py` | Se añadió un ejemplo de validación del lado del servidor para explicar cómo se repetirían las reglas en una aplicación real. |
| Documentación completa del estudiante | `evidencias/` | Se completaron matriz de pruebas, bitácora, informe, investigación, mapa conceptual y actividades del taller. |

## 3. Validaciones revisadas o mejoradas

Se revisaron y mejoraron las siguientes validaciones:

- Nombre completo obligatorio, con mínimo nombre y apellido.
- Rechazo de números y símbolos extraños en el nombre.
- Documento obligatorio, solo numérico, entre 6 y 12 dígitos.
- Rechazo de documentos formados por el mismo dígito repetido.
- Edad obligatoria, entera y entre 13 y 80 años.
- Celular obligatorio, exactamente 10 dígitos e iniciado por 3.
- Rechazo de celulares con letras, espacios, símbolos o dígitos repetidos.
- Correo obligatorio con formato válido.
- Rechazo de correos con espacios o puntos consecutivos.
- Municipio obligatorio, mínimo 3 caracteres y sin símbolos extraños.
- Taller obligatorio y existente en la lista oficial.
- Control de cupo máximo por taller.
- Modalidad obligatoria y válida.
- Horario obligatorio y válido.
- Observaciones opcionales con máximo 180 caracteres.
- Rechazo de etiquetas HTML en observaciones.
- Confirmación obligatoria de uso académico.
- Rechazo de duplicados por documento, correo y celular.

## 4. Mejoras de UX

Se mejoró la experiencia de usuario mediante mensajes más claros, estados visuales de validación, mejor contraste y una interfaz más organizada. Los campos inválidos ahora muestran mensajes específicos, bordes destacados y una señal visual que ayuda al usuario a identificar el problema.

También se mejoraron los botones, tarjetas, tabla, estadísticas y responsive para que el formulario se vea mejor en computadores y celulares. Además, el sistema enfoca el primer campo inválido cuando se intenta enviar un formulario con errores, lo que facilita la corrección.

La barra de progreso, el resumen en vivo, las estadísticas y el registro de pruebas ayudan a que el usuario comprenda lo que está haciendo y verifique si los datos están completos antes de guardar.

## 5. Pruebas realizadas

Se realizaron pruebas con datos vacíos, inválidos, incoherentes, duplicados y válidos. Las pruebas principales fueron:

1. Enviar formulario vacío.
2. Ingresar nombre con números.
3. Ingresar nombre incompleto.
4. Ingresar documento con letras.
5. Ingresar documento con dígitos repetidos.
6. Ingresar edad menor a 13.
7. Ingresar celular con letras.
8. Ingresar celular corto.
9. Ingresar celular que no inicia por 3.
10. Ingresar correo sin formato válido.
11. Ingresar municipio con símbolos extraños.
12. Dejar taller, modalidad u horario sin seleccionar.
13. No marcar la confirmación.
14. Guardar un registro válido.
15. Intentar guardar duplicados por documento, correo o celular.
16. Probar el control de cupos por taller.
17. Filtrar registros guardados.
18. Eliminar un registro individual.
19. Exportar JSON y CSV.
20. Probar exportación sin registros.

## 6. Evidencias anexas

Las evidencias sugeridas para entregar son:

1. Captura del proyecto abierto en Visual Studio Code.
2. Captura del formulario abierto en el navegador.
3. Captura del formulario con errores de validación.
4. Captura de un registro válido guardado en la tabla.
5. Captura de la tabla con estadísticas actualizadas.
6. Captura del mensaje de duplicado.
7. Captura del control de cupos.
8. Captura de la exportación JSON o CSV.
9. Captura del archivo `backend_referencia/validacion_servidor.py`.
10. Captura de la matriz de pruebas diligenciada.

## 7. Reflexión final

Para convertir este proyecto en una aplicación profesional con backend y base de datos, sería necesario crear una API que reciba los datos del formulario, valide nuevamente cada campo en el servidor y guarde la información en una base de datos real.

También sería importante implementar autenticación, control de permisos, protección contra ataques comunes, manejo de errores del servidor, logs, pruebas automatizadas, respaldos de base de datos y despliegue en un servidor seguro.

El frontend seguiría ayudando al usuario con validaciones rápidas y buena experiencia visual, pero el backend sería el encargado de proteger realmente la integridad de los datos antes de guardarlos.


---

# Matriz de pruebas manuales - Semana 13

## Datos generales

- Actividad: Taller práctico de validación de formularios, integridad de datos y UX
- Proyecto: Registro inteligente de talleres comunitarios
- Fecha: 28/05/2026
- Estudiantes: Juan Esteban Rendón Arroyave y Jerónimo Román Cardona

## Objetivo de las pruebas

Comprobar que el formulario rechaza datos vacíos, inválidos, incoherentes o duplicados, y que acepta correctamente un registro completo. También se verifica que la interfaz ayude al usuario con mensajes claros y que las funciones de búsqueda, eliminación y exportación trabajen de forma correcta.

| ID | Caso de prueba | Datos usados | Resultado esperado | Resultado obtenido | ¿Pasó? | Evidencia sugerida |
|---|---|---|---|---|---|---|
| P01 | Enviar formulario vacío | Sin datos | Debe mostrar errores en todos los campos obligatorios. | El formulario bloqueó el envío y mostró mensajes en nombre, documento, edad, celular, correo, municipio, taller, modalidad, horario y confirmación. | Sí | Captura del formulario con errores visibles. |
| P02 | Nombre inválido con números | `Ana 123` | Debe rechazar números en el nombre. | El sistema indicó que el nombre no debe contener números. | Sí | Captura del campo nombre con error. |
| P03 | Nombre incompleto | `Ana` | Debe pedir mínimo nombre y apellido. | El sistema rechazó el dato porque no cumple la longitud ni la estructura de nombre completo. | Sí | Captura del mensaje de nombre. |
| P04 | Documento inválido con letras | `12A` | Debe rechazar letras en el documento. | El sistema indicó que el documento solo debe contener números. | Sí | Captura del campo documento. |
| P05 | Documento incoherente | `111111` | Debe rechazar documento formado por el mismo dígito repetido. | El sistema rechazó el documento porque no representa un dato útil para identificar al participante. | Sí | Captura del mensaje de documento. |
| P06 | Edad menor a la permitida | `10` | Debe rechazar edad menor a 13. | El sistema indicó que la edad mínima permitida es 13 años. | Sí | Captura del campo edad. |
| P07 | Edad con texto | `quince` | Debe rechazar porque la edad debe ser numérica. | El navegador y la validación impiden aceptar un valor no numérico para edad. | Sí | Captura del campo edad. |
| P08 | Celular con letras | `300abc` | Debe rechazar letras. | El sistema indicó que el celular debe escribirse solo con números. | Sí | Captura del campo celular. |
| P09 | Celular corto | `300123` | Debe pedir 10 dígitos. | El sistema rechazó el número porque no cumple la longitud esperada. | Sí | Captura del campo celular. |
| P10 | Celular que no inicia por 3 | `2001234567` | Debe rechazar porque no corresponde al formato móvil esperado. | El sistema indicó que el celular debe tener 10 dígitos e iniciar por 3. | Sí | Captura del campo celular. |
| P11 | Correo inválido | `correo.com` | Debe pedir formato con usuario, arroba y dominio. | El sistema mostró que el correo debe tener formato válido. | Sí | Captura del campo correo. |
| P12 | Correo con puntos consecutivos | `ana..perez@correo.com` | Debe rechazar puntos consecutivos. | El sistema rechazó el correo por estructura incorrecta. | Sí | Captura del campo correo. |
| P13 | Municipio demasiado corto | `A` | Debe pedir mínimo 3 caracteres. | El sistema rechazó el municipio porque era demasiado corto. | Sí | Captura del campo municipio. |
| P14 | Municipio con símbolos extraños | `Medellín@@` | Debe rechazar símbolos no permitidos. | El sistema indicó que el municipio no debe contener símbolos extraños. | Sí | Captura del campo municipio. |
| P15 | Taller sin seleccionar | Campo vacío | Debe impedir el envío hasta seleccionar un taller. | El sistema pidió seleccionar el taller de interés. | Sí | Captura del campo taller. |
| P16 | Modalidad sin seleccionar | Campo vacío | Debe impedir el envío hasta seleccionar modalidad. | El sistema pidió seleccionar una modalidad de participación. | Sí | Captura del campo modalidad. |
| P17 | Horario sin seleccionar | Campo vacío | Debe impedir el envío hasta seleccionar horario. | El sistema pidió seleccionar el horario preferido. | Sí | Captura del campo horario. |
| P18 | Confirmación sin marcar | Casilla sin seleccionar | Debe impedir el envío. | El sistema indicó que se debe confirmar el uso académico de la información. | Sí | Captura de la casilla de confirmación. |
| P19 | Observaciones demasiado largas | Texto de más de 180 caracteres | Debe rechazar el contenido. | El sistema rechazó el texto porque supera el límite permitido. | Sí | Captura del contador y mensaje. |
| P20 | Observaciones con HTML | `<script>alert(1)</script>` | Debe rechazar etiquetas HTML. | El sistema bloqueó el texto por contener etiquetas HTML. | Sí | Captura del campo observaciones. |
| P21 | Registro válido | Nombre completo, documento válido, edad válida, celular válido, correo válido, municipio válido, taller, modalidad, horario y confirmación | Debe guardar el registro en la tabla. | El sistema guardó el registro, actualizó tabla, estadísticas y resumen. | Sí | Captura de tabla con registro guardado. |
| P22 | Registro duplicado por documento | Mismo documento de un registro anterior | Debe rechazar duplicado. | El sistema indicó que ya existe un registro con ese documento. | Sí | Captura del error de duplicado. |
| P23 | Registro duplicado por correo | Mismo correo de un registro anterior | Debe rechazar duplicado. | El sistema indicó que ya existe un registro con ese correo. | Sí | Captura del error de duplicado. |
| P24 | Registro duplicado por celular | Mismo celular de un registro anterior | Debe rechazar duplicado. | El sistema indicó que ya existe un registro con ese celular. | Sí | Captura del error de duplicado. |
| P25 | Control de cupos | Superar la capacidad de un taller | Debe bloquear nuevos registros para ese taller. | El sistema bloqueó el registro al alcanzar el cupo máximo del taller. | Sí | Captura del mensaje de cupos. |
| P26 | Filtrar registros | Texto de búsqueda: nombre, correo o taller | Debe mostrar solo coincidencias. | El sistema filtró la tabla según el texto ingresado. | Sí | Captura del filtro aplicado. |
| P27 | Eliminar registro individual | Botón eliminar | Debe retirar solo el registro seleccionado. | El sistema eliminó el registro seleccionado y actualizó estadísticas. | Sí | Captura antes y después. |
| P28 | Exportar JSON sin registros | Clic en exportar JSON sin registros guardados | Debe avisar que no hay datos para exportar. | El sistema mostró un mensaje indicando que primero se debe guardar un registro válido. | Sí | Captura del aviso. |
| P29 | Exportar JSON con registros | Clic en exportar JSON con registros guardados | Debe descargar archivo JSON. | El sistema generó la descarga del archivo `registros_semana13.json`. | Sí | Captura de descarga o archivo generado. |
| P30 | Exportar CSV con registros | Clic en exportar CSV con registros guardados | Debe descargar archivo CSV. | El sistema generó la descarga del archivo `registros_semana13.csv`. | Sí | Captura de descarga o archivo generado. |

## Conclusión de pruebas

Las pruebas confirmaron que el formulario valida correctamente los campos obligatorios, bloquea datos inválidos, evita duplicados y controla cupos locales por taller. También se comprobó que la interfaz entrega mensajes claros, enfoca el primer campo con error, actualiza estadísticas, permite filtrar registros y protege las exportaciones cuando no hay datos guardados.

La mejora principal fue reforzar la integridad de datos: no basta con que un campo tenga información, también debe ser coherente, útil y seguro para el sistema. Este proceso permitió entender la importancia de probar antes y después de modificar el código.

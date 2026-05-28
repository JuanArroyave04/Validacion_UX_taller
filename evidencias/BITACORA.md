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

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

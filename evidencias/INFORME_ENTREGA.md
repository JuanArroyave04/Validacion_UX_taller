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

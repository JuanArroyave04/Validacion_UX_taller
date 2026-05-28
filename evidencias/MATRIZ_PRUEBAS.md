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

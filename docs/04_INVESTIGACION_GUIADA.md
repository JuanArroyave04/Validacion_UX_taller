# Investigación guiada

Responde con tus propias palabras. Puedes consultar documentación, videos o tutoriales confiables.

# Preguntas técnicas y mini investigación aplicada

## 1. Preguntas técnicas

|  Nº | Pregunta                                                                                      | Respuesta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|   1 | ¿Qué diferencia hay entre validación del lado del cliente y validación del lado del servidor? | La validación del lado del cliente ocurre en el navegador, antes de enviar la información al servidor. Normalmente se hace con HTML, CSS y JavaScript para avisar rápido al usuario si escribió algo mal. La validación del lado del servidor ocurre en el backend, después de recibir los datos. Esta es más segura porque el servidor verifica la información antes de guardarla o procesarla. En un sistema real se deben usar ambas: el frontend ayuda al usuario y el backend protege el sistema. |
|   2 | ¿Por qué no es suficiente validar solo con HTML?                                              | No es suficiente porque las validaciones de HTML son básicas y pueden ser evitadas o modificadas desde el navegador. HTML puede ayudar con campos obligatorios, tipo de correo o rangos numéricos, pero no puede controlar todas las reglas del negocio, duplicados, cupos disponibles, permisos, seguridad o validaciones contra una base de datos.                                                                                                                                                   |
|   3 | ¿Para qué sirve `localStorage`?                                                               | `localStorage` sirve para guardar datos en el navegador del usuario de forma local. Es útil para conservar información sencilla aunque se cierre y se vuelva a abrir la página, por ejemplo preferencias visuales, registros temporales de práctica o configuraciones simples de una aplicación web.                                                                                                                                                                                                   |
|   4 | ¿Qué riesgos tiene guardar información sensible en `localStorage`?                            | El principal riesgo es que la información queda accesible desde el navegador y puede ser leída por scripts que se ejecuten en la misma página. Por eso no se deben guardar contraseñas, tokens importantes, datos bancarios, documentos personales sensibles o información privada. `localStorage` sirve para datos simples, pero no para información crítica de seguridad.                                                                                                                            |
|   5 | ¿Qué es una expresión regular?                                                                | Una expresión regular, también llamada regex, es un patrón que sirve para buscar, comparar o validar texto. Por ejemplo, se puede usar una expresión regular para verificar si un correo tiene formato válido, si un celular contiene solo números o si un documento cumple cierta longitud.                                                                                                                                                                                                           |
|   6 | ¿Qué significa UX?                                                                            | UX significa experiencia de usuario. Se refiere a cómo una persona percibe y usa una aplicación, página o sistema. En un formulario, una buena UX permite que el usuario entienda qué debe escribir, qué errores debe corregir y cómo completar el proceso sin confundirse.                                                                                                                                                                                                                            |
|   7 | ¿Qué es accesibilidad web?                                                                    | La accesibilidad web consiste en diseñar páginas y aplicaciones que puedan ser usadas por la mayor cantidad posible de personas, incluyendo usuarios con discapacidad visual, motriz, auditiva o cognitiva. En formularios, esto implica usar etiquetas claras, buen contraste, navegación por teclado, mensajes de error comprensibles y estructura correcta.                                                                                                                                         |
|   8 | ¿Por qué los mensajes de error deben ser claros?                                              | Los mensajes de error deben ser claros porque el usuario necesita saber qué ocurrió y cómo corregirlo. Un mensaje como “error” no ayuda mucho. En cambio, un mensaje como “Ingrese un correo válido, por ejemplo [nombre@dominio.com](mailto:nombre@dominio.com)” orienta mejor y reduce la frustración.                                                                                                                                                                                               |
|   9 | ¿Qué es una prueba manual de software?                                                        | Una prueba manual de software consiste en revisar el funcionamiento de una aplicación directamente, sin automatizar el proceso. El usuario o evaluador interactúa con el sistema, ingresa datos, prueba errores, observa resultados y verifica si el comportamiento coincide con lo esperado.                                                                                                                                                                                                          |
|  10 | ¿Qué significa depurar código?                                                                | Depurar código significa buscar, analizar y corregir errores en un programa. Incluye revisar mensajes de error, probar partes del código, usar la consola, verificar variables y corregir la lógica para que el sistema funcione correctamente.                                                                                                                                                                                                                                                        |

---

## 2. Mini investigación aplicada

### Formulario real analizado

Para esta mini investigación se tomó como referencia un formulario real de solicitud de información de Cloudflare. Este tipo de formulario permite que una persona solicite información relacionada con documentos, reportes o comunicación empresarial.

### Campos que solicita

El formulario solicita varios datos personales y de contacto, entre ellos:

- Nombre.
- Apellido.
- Nombre de la empresa.
- Correo electrónico.
- Número de teléfono.
- Estado o provincia.
- País.
- Documento solicitado.
- Confirmación sobre si la persona es inversionista.
- Archivo adjunto.
- Código de verificación.

Estos campos permiten identificar a la persona, conocer su empresa, establecer contacto y confirmar la solicitud realizada.

### Validaciones que parece tener

El formulario parece aplicar varias validaciones básicas y necesarias:

- Campos obligatorios para nombre, apellido, empresa, correo, teléfono, estado o provincia y país.
- Validación del correo electrónico para evitar direcciones mal escritas.
- Validación del número de teléfono para impedir datos incompletos.
- Selección obligatoria del país.
- Confirmación sobre si el usuario es inversionista.
- Código de verificación para evitar envíos automáticos o spam.

Estas validaciones ayudan a que el sistema reciba información más completa y confiable.

### Mensajes de error que muestra

El formulario muestra mensajes relacionados con campos requeridos, por ejemplo cuando falta el nombre, apellido, empresa, correo, teléfono, estado o provincia. Estos mensajes son útiles porque indican directamente qué campo debe completarse.

Sin embargo, algunos mensajes podrían ser más específicos. Por ejemplo, además de decir que el correo es obligatorio, sería útil indicar el formato esperado. En el caso del teléfono, sería recomendable explicar si debe incluir indicativo del país, cantidad mínima de dígitos o si solo acepta números.

### Qué mejoraría en su UX

Mejoraría la UX agregando instrucciones más visibles debajo de algunos campos. Por ejemplo, en el teléfono se podría mostrar un texto de ayuda como: “Ingrese el número con indicativo del país”. En el correo se podría incluir un ejemplo como: “[nombre@empresa.com](mailto:nombre@empresa.com)”.

También mejoraría la agrupación visual de los campos, separando datos personales, datos de empresa, solicitud y verificación. Esto haría que el formulario se entendiera más rápido.

Otra mejora sería mostrar los errores junto al campo correspondiente y no solamente al intentar enviar el formulario. Así el usuario puede corregir mientras escribe.

### Qué datos podrían quedar mal si no se validan

Si el formulario no valida correctamente, podrían quedar mal datos importantes como el correo, el teléfono, el país, el nombre de la empresa o la solicitud del documento.

Un correo mal escrito impediría contactar al usuario. Un teléfono incorrecto dificultaría una llamada o confirmación. Un país mal seleccionado podría afectar la clasificación de la solicitud. Un documento solicitado incorrectamente podría generar una respuesta equivocada. También podrían entrar registros falsos o repetidos si no se controla la información recibida.

---

## 3. Conclusión

La validación de formularios es fundamental en cualquier aplicación real porque ayuda a proteger la calidad de los datos y mejora la experiencia del usuario. El frontend permite avisar rápidamente cuando algo está mal, pero el backend debe confirmar que la información recibida sea válida antes de guardarla.

También se comprendió que la UX, la accesibilidad y los mensajes de error son partes importantes del formulario. No basta con impedir el envío de datos incorrectos; el sistema debe orientar al usuario para que pueda corregirlos de manera clara.

Finalmente, analizar un formulario real permite entender que los problemas vistos en clase también aparecen en sistemas profesionales: datos vacíos, correos inválidos, teléfonos mal escritos, campos obligatorios, seguridad básica y necesidad de pruebas manuales.

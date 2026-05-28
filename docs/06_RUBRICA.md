# Rúbrica de evaluación

| Criterio                | Superior                                                     | Alto                                          | Básico                                 | Bajo                             | Valor |
| ----------------------- | ------------------------------------------------------------ | --------------------------------------------- | -------------------------------------- | -------------------------------- | ----: |
| Ejecución del proyecto  | Abre, ejecuta y explica la estructura completa.              | Abre y ejecuta correctamente.                 | Ejecuta con ayuda.                     | No logra ejecutar.               |   15% |
| Modificación de código  | Modifica HTML, CSS y JS con sentido técnico.                 | Modifica al menos dos archivos correctamente. | Modifica parcialmente.                 | No modifica o rompe el proyecto. |   25% |
| Validación e integridad | Mejora reglas y controla errores/duplicados.                 | Aplica validaciones funcionales.              | Reconoce validaciones pero con fallas. | No valida correctamente.         |   25% |
| Pruebas                 | Prueba casos válidos, inválidos y duplicados con evidencias. | Presenta varias pruebas claras.               | Presenta pocas pruebas.                | No evidencia pruebas.            |   20% |
| Documentación           | Bitácora e informe explican cambios, errores y decisiones.   | Documenta cambios principales.                | Documenta de forma superficial.        | No documenta.                    |   15% |

## Recomendación para autoevaluarte

# Revisión final antes de entregar

## 1. ¿Mi proyecto abre sin errores?

Sí. El proyecto puede abrirse desde el archivo `index.html` en el navegador. La estructura principal del formulario carga correctamente, los estilos se aplican y los archivos JavaScript funcionan sin impedir la visualización de la página.

También se recomienda abrir el proyecto con Live Server en Visual Studio Code para comprobar que todos los archivos carguen correctamente y que no aparezcan errores en la consola del navegador.

---

## 2. ¿Mis validaciones funcionan?

Sí. Las validaciones del formulario funcionan porque revisan que los datos ingresados por el usuario sean completos, correctos y coherentes antes de permitir el registro.

Se validan aspectos como:

- Campos obligatorios.
- Nombre completo.
- Edad mínima permitida.
- Celular con formato válido.
- Correo electrónico correcto.
- Selección de taller.
- Confirmación obligatoria.
- Control de datos incompletos o mal escritos.

Estas validaciones ayudan a evitar que el sistema guarde información incorrecta.

---

## 3. ¿Puedo explicar qué cambié?

Sí. Los cambios realizados se pueden explicar de forma clara:

- En `index.html` se mejoró la estructura del formulario y la organización de los campos.
- En `css/styles.css` se mejoró la apariencia visual, la distribución, los botones, los mensajes y la adaptación a diferentes pantallas.
- En los archivos JavaScript se fortaleció la lógica de validación para controlar errores antes de registrar la información.
- Se mejoró la experiencia del usuario mediante mensajes más claros y una interfaz más ordenada.
- Se completaron las actividades, la matriz de pruebas, la bitácora, la investigación y el mapa conceptual.

---

## 4. ¿Tengo capturas suficientes?

Para entregar el trabajo completo, se deben incluir como mínimo estas capturas:

1. Proyecto abierto en Visual Studio Code.
2. Formulario abierto en el navegador.
3. Formulario mostrando errores al enviar datos incorrectos.
4. Formulario con datos válidos antes de enviarlo.
5. Registro exitoso o resultado después del envío.
6. Consola del navegador sin errores importantes.
7. Matriz de pruebas completa.
8. Archivos modificados visibles en el proyecto.

Si ya tienes esas capturas, la evidencia está completa. Si falta alguna, se debe tomar antes de entregar.

---

## 5. ¿La matriz de pruebas está completa?

Sí, la matriz de pruebas está completa si incluye mínimo cinco casos de prueba. Sin embargo, para una entrega más profesional, es mejor incluir más de cinco casos.

La matriz debe tener pruebas como:

- Envío del formulario vacío.
- Nombre incompleto.
- Edad inválida.
- Celular con letras.
- Correo mal escrito.
- Taller sin seleccionar.
- Confirmación sin marcar.
- Envío correcto con todos los datos válidos.

Cada caso debe indicar el dato probado, el resultado esperado, el resultado obtenido y si la prueba fue aprobada.

---

# Conclusión de revisión

El proyecto está preparado para entregarse porque contiene validaciones funcionales, mejoras visuales, respuestas completas a las actividades, bitácora, matriz de pruebas e investigación. Antes de enviarlo definitivamente, solo se debe confirmar que las capturas estén agregadas y que el archivo final abra correctamente desde el computador donde se va a presentar.

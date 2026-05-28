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

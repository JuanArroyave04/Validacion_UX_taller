/*
  ============================================================
  Archivo: js/data.js

  Datos base centralizados de la aplicación.
  Aquí se definen opciones reutilizables: talleres, horarios,
  municipios sugeridos, ejemplos de prueba y mensajes generales.
  ============================================================
*/

window.AppData = {
  workshops: [
    { value: "agricultura-digital", label: "Agricultura digital", capacity: 4 },
    { value: "programacion-web", label: "Programación web inicial", capacity: 4 },
    { value: "emprendimiento", label: "Emprendimiento comunitario", capacity: 3 },
    { value: "ia-basica", label: "Introducción a inteligencia artificial", capacity: 3 },
    { value: "ciberseguridad-basica", label: "Ciberseguridad básica para jóvenes", capacity: 2 }
  ],

  schedules: [
    { value: "manana", label: "Mañana" },
    { value: "tarde", label: "Tarde" },
    { value: "sabado", label: "Sábado" }
  ],

  modalities: ["presencial", "virtual", "mixta"],

  municipalitySuggestions: [
    "El Progreso",
    "San José",
    "La Esperanza",
    "Santa Elena",
    "La Primavera",
    "Buenos Aires",
    "Rionegro",
    "Medellín",
    "Bello",
    "Envigado"
  ],

  exampleValid: {
    fullName: "Ana María Pérez Gómez",
    documentId: "1023456789",
    age: "16",
    phone: "3001234567",
    email: "ana.perez@correo.edu.co",
    municipality: "El Progreso",
    workshop: "programacion-web",
    modality: "presencial",
    schedule: "tarde",
    comments: "Tengo disponibilidad después de clase.",
    terms: true
  },

  exampleInvalid: {
    fullName: "Ana 123",
    documentId: "12A",
    age: "10",
    phone: "300abc",
    email: "correo.com",
    municipality: "A!",
    workshop: "",
    modality: "",
    schedule: "",
    comments: "x".repeat(181),
    terms: false
  },

  messages: {
    saved: "Registro guardado correctamente. Revisa la tabla, las estadísticas y la disponibilidad de cupos.",
    invalid: "Hay datos por corregir. Cada campo indica exactamente qué debes ajustar.",
    duplicate: "No se guardó el registro porque ya existe un documento, correo o celular igual.",
    cleared: "Se borraron los registros guardados en este navegador.",
    exported: "Archivo exportado. Revisa la carpeta de descargas del navegador.",
    emptyExport: "No hay registros para exportar. Primero guarda un registro válido."
  }
};

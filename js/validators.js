/*
  ============================================================
  Archivo: js/validators.js

  Reglas de validación e integridad de datos.
  Este archivo decide si la información puede guardarse o si debe
  devolverse al usuario con un mensaje claro y accionable.
  ============================================================
*/

window.AppValidators = (() => {
  const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '\-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
  const MUNICIPALITY_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+(?:[ '\-.][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+)*$/;
  const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  function clean(value) {
    return String(value ?? "").trim();
  }

  function normalizeSpaces(value) {
    return clean(value).replace(/\s+/g, " ");
  }

  function normalizeEmail(value) {
    return clean(value).toLowerCase();
  }

  function onlyDigits(value) {
    return clean(value).replace(/\D/g, "");
  }

  function result(valid, message = "") {
    return { valid, message };
  }

  function hasRepeatedSameDigit(value) {
    return /^(\d)\1+$/.test(value);
  }

  function findWorkshop(value) {
    return window.AppData.workshops.find((workshop) => workshop.value === clean(value));
  }

  function findSchedule(value) {
    return window.AppData.schedules.find((schedule) => schedule.value === clean(value));
  }

  function validateFullName(value) {
    const name = normalizeSpaces(value);
    const parts = name.split(" ").filter(Boolean);

    if (!name) return result(false, "Escribe el nombre completo del participante.");
    if (name.length < 7) return result(false, "El nombre completo debe tener mínimo 7 caracteres.");
    if (/\d/.test(name)) return result(false, "El nombre no debe contener números.");
    if (!NAME_PATTERN.test(name)) return result(false, "El nombre solo debe usar letras, espacios, guiones o apóstrofes.");
    if (parts.length < 2) return result(false, "Incluye mínimo nombre y apellido.");
    if (parts.some((part) => part.length < 2)) return result(false, "Cada parte del nombre debe tener mínimo 2 letras.");

    return result(true);
  }

  function validateDocumentId(value) {
    const raw = clean(value);
    const digits = onlyDigits(value);

    if (!raw) return result(false, "Escribe el número de documento.");
    if (digits !== raw) return result(false, "El documento solo debe contener números, sin puntos ni letras.");
    if (digits.length < 6 || digits.length > 12) return result(false, "El documento debe tener entre 6 y 12 dígitos.");
    if (hasRepeatedSameDigit(digits)) return result(false, "El documento no puede estar formado por el mismo dígito repetido.");

    return result(true);
  }

  function validateAge(value) {
    const raw = clean(value);
    const age = Number(raw);

    if (!raw) return result(false, "Escribe la edad del participante.");
    if (!/^\d+$/.test(raw)) return result(false, "La edad debe escribirse solo con números enteros.");
    if (!Number.isInteger(age)) return result(false, "La edad debe ser un número entero.");
    if (age < 13) return result(false, "La edad mínima permitida es 13 años.");
    if (age > 80) return result(false, "La edad máxima permitida es 80 años.");

    return result(true);
  }

  function validatePhone(value) {
    const raw = clean(value);
    const digits = onlyDigits(value);

    if (!raw) return result(false, "Escribe el número de celular.");
    if (digits !== raw) return result(false, "El celular debe escribirse solo con números, sin letras, espacios ni símbolos.");
    if (!/^3\d{9}$/.test(digits)) return result(false, "El celular debe tener 10 dígitos e iniciar por 3. Ejemplo: 3001234567.");
    if (hasRepeatedSameDigit(digits)) return result(false, "El celular no puede estar formado por el mismo dígito repetido.");

    return result(true);
  }

  function validateEmail(value) {
    const email = normalizeEmail(value);
    const [localPart = "", domain = ""] = email.split("@");

    if (!email) return result(false, "Escribe un correo electrónico.");
    if (email.includes(" ")) return result(false, "El correo no debe contener espacios.");
    if (!EMAIL_PATTERN.test(email)) return result(false, "El correo debe tener un formato válido. Ejemplo: nombre@dominio.com.");
    if (email.includes("..")) return result(false, "El correo no debe contener puntos consecutivos.");
    if (localPart.length < 3) return result(false, "La parte antes de la arroba debe tener mínimo 3 caracteres.");
    if (!domain.includes(".")) return result(false, "El dominio del correo debe incluir una extensión. Ejemplo: correo.edu.co.");

    return result(true);
  }

  function validateMunicipality(value) {
    const municipality = normalizeSpaces(value);

    if (!municipality) return result(false, "Escribe el municipio, barrio o vereda.");
    if (municipality.length < 3) return result(false, "El municipio o vereda debe tener mínimo 3 caracteres.");
    if (/^[0-9]+$/.test(municipality)) return result(false, "El municipio o vereda no puede ser solo números.");
    if (!MUNICIPALITY_PATTERN.test(municipality)) return result(false, "El municipio no debe contener símbolos extraños. Usa letras, números, espacios o guiones.");

    return result(true);
  }

  function validateWorkshop(value, records = []) {
    const workshop = findWorkshop(value);
    if (!clean(value)) return result(false, "Selecciona el taller al que deseas inscribirte.");
    if (!workshop) return result(false, "El taller seleccionado no existe en la lista oficial.");

    const currentCount = records.filter((record) => record.workshop === workshop.value).length;
    if (currentCount >= workshop.capacity) {
      return result(false, `El taller ${workshop.label} ya alcanzó su cupo máximo de ${workshop.capacity} registros.`);
    }

    return result(true);
  }

  function validateModality(value) {
    const modality = clean(value);
    if (!modality) return result(false, "Selecciona la modalidad de participación.");
    if (!window.AppData.modalities.includes(modality)) return result(false, "La modalidad seleccionada no es válida.");
    return result(true);
  }

  function validateSchedule(value) {
    if (!clean(value)) return result(false, "Selecciona el horario preferido.");
    if (!findSchedule(value)) return result(false, "El horario seleccionado no existe en la lista oficial.");
    return result(true);
  }

  function validateComments(value) {
    const comments = clean(value);
    if (comments.length > 180) return result(false, "Las observaciones no pueden superar 180 caracteres.");
    if (/<\/?[a-z][\s\S]*>/i.test(comments)) return result(false, "Las observaciones no deben incluir etiquetas HTML.");
    return result(true);
  }

  function validateTerms(value) {
    if (!value) return result(false, "Debes confirmar el uso académico de la información para continuar.");
    return result(true);
  }

  function validateDuplicates(data, records) {
    const documentId = onlyDigits(data.documentId);
    const phone = onlyDigits(data.phone);
    const email = normalizeEmail(data.email);

    const errors = {};

    records.forEach((record) => {
      if (documentId && record.documentId === documentId) errors.documentId = result(false, "Ya existe un registro con este documento.");
      if (phone && record.phone === phone) errors.phone = result(false, "Ya existe un registro con este celular.");
      if (email && record.email === email) errors.email = result(false, "Ya existe un registro con este correo.");
    });

    return errors;
  }

  function validateForm(data, records = []) {
    const results = {
      fullName: validateFullName(data.fullName),
      documentId: validateDocumentId(data.documentId),
      age: validateAge(data.age),
      phone: validatePhone(data.phone),
      email: validateEmail(data.email),
      municipality: validateMunicipality(data.municipality),
      workshop: validateWorkshop(data.workshop, records),
      modality: validateModality(data.modality),
      schedule: validateSchedule(data.schedule),
      comments: validateComments(data.comments),
      terms: validateTerms(data.terms)
    };

    return { ...results, ...validateDuplicates(data, records) };
  }

  function isValid(results) {
    return Object.values(results).every((item) => item.valid);
  }

  function normalizeData(data) {
    const workshop = findWorkshop(data.workshop);
    const schedule = findSchedule(data.schedule);

    return {
      fullName: normalizeSpaces(data.fullName),
      documentId: onlyDigits(data.documentId),
      age: Number(data.age),
      phone: onlyDigits(data.phone),
      email: normalizeEmail(data.email),
      municipality: normalizeSpaces(data.municipality),
      workshop: clean(data.workshop),
      workshopLabel: workshop ? workshop.label : clean(data.workshop),
      modality: clean(data.modality),
      schedule: clean(data.schedule),
      scheduleLabel: schedule ? schedule.label : clean(data.schedule),
      comments: clean(data.comments),
      terms: Boolean(data.terms)
    };
  }

  return {
    clean,
    normalizeSpaces,
    normalizeEmail,
    onlyDigits,
    validateForm,
    isValid,
    normalizeData
  };
})();

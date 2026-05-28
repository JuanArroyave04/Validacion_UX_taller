/*
  ============================================================
  Archivo: js/storage.js

  Capa de almacenamiento local.
  localStorage sirve para esta práctica académica; en una aplicación
  real debe complementarse con API, backend, base de datos y seguridad.
  ============================================================
*/

window.AppStorage = (() => {
  const STORAGE_KEY = "semana13_registros_talleres";

  function getRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("No se pudieron leer los registros:", error);
      return [];
    }
  }

  function setRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function createRecord(data) {
    return {
      id: window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : `registro-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...data
    };
  }

  function saveRecord(record) {
    const records = getRecords();
    records.push(record);
    setRecords(records);
    return record;
  }

  function deleteRecord(id) {
    const updated = getRecords().filter((record) => record.id !== id);
    setRecords(updated);
    return updated;
  }

  function clearRecords() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function recordsToJson(records) {
    return JSON.stringify(records, null, 2);
  }

  function recordsToCsv(records) {
    const headers = ["nombre", "documento", "edad", "celular", "correo", "municipio", "taller", "modalidad", "horario", "fecha"];
    const rows = records.map((record) => [
      record.fullName,
      record.documentId,
      record.age,
      record.phone,
      record.email,
      record.municipality,
      record.workshopLabel,
      record.modality,
      record.scheduleLabel,
      record.createdAt
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(","))
      .join("\n");

    return `\uFEFF${csv}`;
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return {
    getRecords,
    setRecords,
    createRecord,
    saveRecord,
    deleteRecord,
    clearRecords,
    recordsToJson,
    recordsToCsv,
    downloadFile
  };
})();

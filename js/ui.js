/*
  ============================================================
  Archivo: js/ui.js

  Capa de interfaz de usuario.
  Presenta opciones, errores, resumen, tabla, estadísticas,
  notificaciones y señales visuales de validación.
  ============================================================
*/

window.AppUI = (() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  function populateBaseOptions() {
    const workshopSelect = $("#workshop");
    const scheduleSelect = $("#schedule");
    const municipalityList = $("#municipalitySuggestions");

    window.AppData.workshops.forEach((workshop) => {
      const option = document.createElement("option");
      option.value = workshop.value;
      option.textContent = `${workshop.label} - ${workshop.capacity} cupos`;
      option.dataset.capacity = String(workshop.capacity);
      workshopSelect.appendChild(option);
    });

    window.AppData.schedules.forEach((schedule) => {
      const option = document.createElement("option");
      option.value = schedule.value;
      option.textContent = schedule.label;
      scheduleSelect.appendChild(option);
    });

    window.AppData.municipalitySuggestions.forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      municipalityList.appendChild(option);
    });
  }

  function readFormData(form) {
    const formData = new FormData(form);
    return {
      fullName: formData.get("fullName"),
      documentId: formData.get("documentId"),
      age: formData.get("age"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      municipality: formData.get("municipality"),
      workshop: formData.get("workshop"),
      modality: formData.get("modality"),
      schedule: formData.get("schedule"),
      comments: formData.get("comments"),
      terms: formData.get("terms") === "on"
    };
  }

  function renderValidation(results, touchedFields = null) {
    Object.entries(results).forEach(([fieldName, result]) => {
      if (touchedFields && !touchedFields.has(fieldName)) return;

      const field = $(`[name="${fieldName}"]`);
      const error = $(`#error-${fieldName}`);
      const wrapper = $(`[data-field-wrapper="${fieldName}"]`);

      if (!field || !error) return;

      const hasValue = field.type === "checkbox" ? field.checked : Boolean(window.AppValidators.clean(field.value));
      field.setAttribute("aria-invalid", String(!result.valid));
      field.classList.toggle("is-invalid", !result.valid);
      field.classList.toggle("is-valid", result.valid && hasValue);
      if (wrapper) wrapper.classList.toggle("has-error", !result.valid);

      error.textContent = result.valid ? "" : result.message;
    });
  }

  function clearValidation() {
    $$(".field-error").forEach((item) => (item.textContent = ""));
    $$(".field").forEach((field) => field.classList.remove("has-error"));
    $$("input, select, textarea").forEach((field) => {
      field.removeAttribute("aria-invalid");
      field.classList.remove("is-invalid", "is-valid");
    });
  }

  function focusFirstInvalid(results) {
    const firstInvalid = Object.entries(results).find(([, result]) => !result.valid);
    if (!firstInvalid) return;

    const [fieldName] = firstInvalid;
    const field = $(`[name="${fieldName}"]`);
    if (field) field.focus({ preventScroll: false });
  }

  function updateProgress(data) {
    const requiredFields = ["fullName", "documentId", "age", "phone", "email", "municipality", "workshop", "modality", "schedule", "terms"];
    const completed = requiredFields.filter((field) => {
      const value = data[field];
      return typeof value === "boolean" ? value : Boolean(window.AppValidators.clean(value));
    }).length;

    const percent = Math.round((completed / requiredFields.length) * 100);
    $("#progressLabel").textContent = `${percent}%`;
    $("#progressBar").style.width = `${percent}%`;
  }

  function renderSummary(data) {
    const workshop = window.AppData.workshops.find((item) => item.value === data.workshop);
    const schedule = window.AppData.schedules.find((item) => item.value === data.schedule);

    const summary = [
      ["Nombre", data.fullName || "Pendiente"],
      ["Documento", data.documentId || "Pendiente"],
      ["Contacto", data.phone || "Pendiente"],
      ["Correo", data.email || "Pendiente"],
      ["Municipio", data.municipality || "Pendiente"],
      ["Taller", workshop ? `${workshop.label} (${workshop.capacity} cupos)` : "Pendiente"],
      ["Horario", schedule ? schedule.label : "Pendiente"]
    ];

    $("#liveSummary").innerHTML = summary
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");
  }

  function updateCommentCounter() {
    const comments = $("#comments");
    const counter = $("#commentCounter");
    counter.textContent = `${comments.value.length}/180`;
    counter.classList.toggle("counter--limit", comments.value.length >= 170);
  }

  function renderRecords(records) {
    const tbody = $("#recordsTableBody");

    if (!records.length) {
      tbody.innerHTML = `<tr><td class="empty-row" colspan="9">No hay registros guardados todavía. Prueba primero un caso válido.</td></tr>`;
      return;
    }

    tbody.innerHTML = records
      .map((record) => `
        <tr>
          <td>${escapeHtml(record.fullName)}</td>
          <td>${escapeHtml(record.documentId)}</td>
          <td>${escapeHtml(record.age)}</td>
          <td>${escapeHtml(record.phone)}</td>
          <td>${escapeHtml(record.email)}</td>
          <td><span class="badge">${escapeHtml(record.workshopLabel)}</span></td>
          <td>${escapeHtml(record.modality)}</td>
          <td>${escapeHtml(record.scheduleLabel)}</td>
          <td><button class="button button--danger button--small" type="button" data-delete-record="${escapeHtml(record.id)}">Eliminar</button></td>
        </tr>
      `)
      .join("");
  }

  function renderStats(records) {
    const total = records.length;
    const totalCapacity = window.AppData.workshops.reduce((sum, workshop) => sum + workshop.capacity, 0);
    const available = Math.max(totalCapacity - total, 0);
    const averageAge = total ? Math.round(records.reduce((sum, record) => sum + Number(record.age || 0), 0) / total) : 0;
    const uniqueWorkshops = new Set(records.map((record) => record.workshop)).size;
    const virtualOrMixed = records.filter((record) => ["virtual", "mixta"].includes(record.modality)).length;

    const stats = [
      [total, "Registros"],
      [averageAge || "-", "Edad promedio"],
      [available, "Cupos disponibles"],
      [uniqueWorkshops, "Talleres usados"],
      [virtualOrMixed, "Virtuales o mixtos"]
    ];

    $("#statsGrid").innerHTML = stats
      .map(([value, label]) => `<article class="stat-card"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></article>`)
      .join("");
  }

  function notify(message) {
    let toast = $("#toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(notify.timeoutId);
    notify.timeoutId = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
  }

  function updateTestLog(message) {
    const now = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    $("#testLog").textContent = `[${now}] ${message}`;
  }

  function fillForm(form, data) {
    Object.entries(data).forEach(([name, value]) => {
      const field = form.elements[name];
      if (!field) return;

      if (field.type === "checkbox") {
        field.checked = Boolean(value);
      } else {
        field.value = value;
      }
    });
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  return {
    $,
    $$,
    populateBaseOptions,
    readFormData,
    renderValidation,
    clearValidation,
    focusFirstInvalid,
    updateProgress,
    renderSummary,
    updateCommentCounter,
    renderRecords,
    renderStats,
    notify,
    updateTestLog,
    fillForm,
    escapeHtml
  };
})();

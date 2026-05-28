"""
Validacion de servidor - referencia academica Semana 13.

Este archivo muestra como repetir reglas importantes en backend.
No esta conectado al formulario porque el proyecto original es estatico,
pero sirve como ejemplo profesional de proteccion de integridad de datos.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Any

WORKSHOPS = {
    "agricultura-digital": {"label": "Agricultura digital", "capacity": 4},
    "programacion-web": {"label": "Programacion web inicial", "capacity": 4},
    "emprendimiento": {"label": "Emprendimiento comunitario", "capacity": 3},
    "ia-basica": {"label": "Introduccion a inteligencia artificial", "capacity": 3},
    "ciberseguridad-basica": {"label": "Ciberseguridad basica para jovenes", "capacity": 2},
}

SCHEDULES = {"manana", "tarde", "sabado"}
MODALITIES = {"presencial", "virtual", "mixta"}

NAME_PATTERN = re.compile(r"^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '\-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$")
EMAIL_PATTERN = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
MUNICIPALITY_PATTERN = re.compile(r"^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+(?:[ '\-.][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+)*$")


@dataclass
class ValidationResult:
    valid: bool
    errors: dict[str, str]


def clean(value: Any) -> str:
    return str(value or "").strip()


def normalize_spaces(value: Any) -> str:
    return re.sub(r"\s+", " ", clean(value))


def only_digits(value: Any) -> str:
    return re.sub(r"\D", "", clean(value))


def same_repeated_digit(value: str) -> bool:
    return bool(value) and len(set(value)) == 1


def validate_registration(data: dict[str, Any], existing_records: list[dict[str, Any]] | None = None) -> ValidationResult:
    existing_records = existing_records or []
    errors: dict[str, str] = {}

    full_name = normalize_spaces(data.get("fullName"))
    document_id = only_digits(data.get("documentId"))
    phone = only_digits(data.get("phone"))
    email = clean(data.get("email")).lower()
    municipality = normalize_spaces(data.get("municipality"))
    workshop = clean(data.get("workshop"))
    modality = clean(data.get("modality"))
    schedule = clean(data.get("schedule"))
    comments = clean(data.get("comments"))
    terms = bool(data.get("terms"))

    if not full_name or len(full_name.split()) < 2 or not NAME_PATTERN.match(full_name):
        errors["fullName"] = "Nombre completo invalido. Debe incluir nombre y apellido sin numeros."

    if not document_id or not 6 <= len(document_id) <= 12 or same_repeated_digit(document_id):
        errors["documentId"] = "Documento invalido. Debe tener entre 6 y 12 digitos utiles."

    try:
        age = int(clean(data.get("age")))
    except ValueError:
        errors["age"] = "Edad invalida. Debe ser un numero entero."
    else:
        if age < 13 or age > 80:
            errors["age"] = "Edad fuera del rango permitido: 13 a 80 anos."

    if not re.fullmatch(r"3\d{9}", phone) or same_repeated_digit(phone):
        errors["phone"] = "Celular invalido. Debe tener 10 digitos e iniciar por 3."

    if not EMAIL_PATTERN.fullmatch(email) or ".." in email:
        errors["email"] = "Correo invalido. Debe tener formato real y no contener espacios."

    if not municipality or len(municipality) < 3 or not MUNICIPALITY_PATTERN.match(municipality):
        errors["municipality"] = "Municipio invalido. Debe ser claro y sin simbolos extranos."

    if workshop not in WORKSHOPS:
        errors["workshop"] = "El taller seleccionado no existe."
    else:
        enrolled = sum(1 for record in existing_records if record.get("workshop") == workshop)
        if enrolled >= WORKSHOPS[workshop]["capacity"]:
            errors["workshop"] = "El taller ya alcanzo su cupo maximo."

    if modality not in MODALITIES:
        errors["modality"] = "La modalidad seleccionada no es valida."

    if schedule not in SCHEDULES:
        errors["schedule"] = "El horario seleccionado no es valido."

    if len(comments) > 180 or re.search(r"<\/?[a-z][\s\S]*>", comments, re.IGNORECASE):
        errors["comments"] = "Las observaciones no deben superar 180 caracteres ni incluir HTML."

    if not terms:
        errors["terms"] = "Debe aceptarse el uso academico de la informacion."

    for record in existing_records:
        if document_id and record.get("documentId") == document_id:
            errors["documentId"] = "Ya existe un registro con este documento."
        if phone and record.get("phone") == phone:
            errors["phone"] = "Ya existe un registro con este celular."
        if email and record.get("email") == email:
            errors["email"] = "Ya existe un registro con este correo."

    return ValidationResult(valid=not errors, errors=errors)


if __name__ == "__main__":
    sample = {
        "fullName": "Ana Maria Perez Gomez",
        "documentId": "1023456789",
        "age": "16",
        "phone": "3001234567",
        "email": "ana.perez@correo.edu.co",
        "municipality": "El Progreso",
        "workshop": "programacion-web",
        "modality": "presencial",
        "schedule": "tarde",
        "comments": "Registro de prueba academica.",
        "terms": True,
    }
    result = validate_registration(sample)
    print("Registro valido:", result.valid)
    print("Errores:", result.errors)

"use strict";

const contact = document.querySelector("#contact");
const fields = [...contact.querySelectorAll("input, textarea")];
const formResult = document.querySelector("#form-result");

// Use native constraints through the ValidityState API and present inline errors.
contact.noValidate = true;

function validateField(field) {
  const value = field.value.trim();
  let message = "";
  if (field.required && !value) message = "Bu alanı doldurun.";
  else if (field.validity.typeMismatch) message = "Geçerli bir e-posta adresi yazın.";
  else if (field.minLength > 0 && value.length < field.minLength) {
    message = "En az " + field.minLength + " karakter yazın.";
  } else if (field.maxLength > 0 && value.length > field.maxLength) {
    message = "En fazla " + field.maxLength + " karakter yazın.";
  }
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

contact.addEventListener("input", event => {
  formResult.textContent = "";
  if (event.target.hasAttribute("aria-invalid")) validateField(event.target);
});

contact.addEventListener("submit", event => {
  event.preventDefault();
  formResult.textContent = "";
  const invalid = fields.filter(field => !validateField(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  formResult.textContent = "Form doğrulandı. Bu sitede gönderim yapılmaz.";
});

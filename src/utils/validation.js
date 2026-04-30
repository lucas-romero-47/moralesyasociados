export function validateContactForm(form) {
  const errors = {};

  if (!form.nombre.trim()) {
    errors.nombre = 'El nombre es obligatorio';
  }

  if (!form.email.trim() && !form.telefono.trim()) {
    errors.email = 'Ingresá un email o teléfono';
    errors.telefono = 'Ingresá un email o teléfono';
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'El formato del email no es válido';
  }

  if (!form.tema.trim()) {
    errors.tema = 'Indicá el tema a tratar';
  }

  return errors;
}

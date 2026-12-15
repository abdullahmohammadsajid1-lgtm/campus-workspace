// Accepts ac.bd and any subdomain of it, e.g. student@iiuc.ac.bd
const INSTITUTIONAL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i;
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isInstitutionalEmail = (email = "") => INSTITUTIONAL.test(email.trim());

function checkEmail(email) {
  if (!email.trim()) return "Enter your institutional email address.";
  if (!EMAIL_SHAPE.test(email.trim())) return "Enter a valid email address.";
  if (!isInstitutionalEmail(email)) return "Use your institutional email ending in @ac.bd.";
  return null;
}

export function validateLogin({ email, password }) {
  const e = {};
  const emailError = checkEmail(email);
  if (emailError) e.email = emailError;
  if (!password) e.password = "Enter your password.";
  return e;
}

export function validateRegister({ email, password, confirm }) {
  const e = {};
  const emailError = checkEmail(email);
  if (emailError) e.email = emailError;
  if (password.length < 8) e.password = "Use at least 8 characters.";
  if (confirm !== password) e.confirm = "Passwords do not match.";
  return e;
}

export function validateNote({ title, content }) {
  const e = {};
  if (!title.trim()) e.title = "Add a title.";
  else if (title.trim().length > 100) e.title = "Keep the title under 100 characters.";
  if (!content.trim()) e.content = "Write something in the note.";
  else if (content.trim().length > 5000) e.content = "Keep the note under 5000 characters.";
  return e;
}

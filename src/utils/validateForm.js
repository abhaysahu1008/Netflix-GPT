export function checkValidation(email, password, name) {
  const error = {};

  if (name !== undefined && !name.trim()) {
    error.name = "Name is required";
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Allow passwords that are at least 6 characters long.
  // Firebase minimum for email/password is 6 characters; keep validation simple
  // so users don't get blocked by overly strict client-side rules.
  const passwordRegex = /^.{6,}$/;

  if (!emailRegex.test(email)) {
    error.email = "Invalid email";
  }

  if (!passwordRegex.test(password)) {
    error.password = "Password must be at least 6 characters";
  }

  return error;
}

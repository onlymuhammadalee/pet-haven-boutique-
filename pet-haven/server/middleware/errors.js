export function notFound(_req, res) {
  res.status(404).json({ error: "Resource not found" });
}

export function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server error" });
}

// Tiny field validator: rules = { field: { required, email, min } }
export function validate(body, rules) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const value = (body[field] ?? "").toString().trim();
    if (rule.required && !value) {
      errors[field] = "This field is required";
      continue;
    }
    if (rule.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field] = "Enter a valid email address";
    }
    if (rule.min && value.length < rule.min) {
      errors[field] = `Must be at least ${rule.min} characters`;
    }
  }
  return errors;
}

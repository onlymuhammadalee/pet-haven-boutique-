import { Router } from "express";
import { validate } from "../middleware/errors.js";
import { submissions } from "../data/seed.js";
const router = Router();
router.post("/", (req, res) => {
  const errors = validate(req.body, {
    name: { required: true, min: 2 },
    email: { required: true, email: true },
    message: { required: true, min: 10 },
  });
  if (Object.keys(errors).length) return res.status(422).json({ errors });
  const entry = { id: Date.now().toString(), ...req.body, at: new Date().toISOString() };
  submissions.contacts.push(entry);
  res.status(201).json({ message: "Thanks — we'll be in touch within one business day." });
});
export default router;

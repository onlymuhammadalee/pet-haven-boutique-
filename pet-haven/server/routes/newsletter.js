import { Router } from "express";
import { validate } from "../middleware/errors.js";
import { submissions } from "../data/seed.js";
const router = Router();
router.post("/", (req, res) => {
  const errors = validate(req.body, { email: { required: true, email: true } });
  if (Object.keys(errors).length) return res.status(422).json({ errors });
  const email = req.body.email.trim().toLowerCase();
  if (submissions.subscribers.includes(email))
    return res.status(200).json({ message: "You're already on the list!" });
  submissions.subscribers.push(email);
  res.status(201).json({ message: "Welcome to the pack — check your inbox." });
});
export default router;

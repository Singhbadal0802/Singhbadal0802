import ContactMessage from "../models/contactMessage.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createContactMessage = async (req, res) => {
  const { name, email, subject = "", message } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({ message: "Invalid contact form data." });
  }

  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  if (
    !trimmedName ||
    trimmedName.length > 100 ||
    !EMAIL_PATTERN.test(normalizedEmail) ||
    normalizedEmail.length > 254 ||
    trimmedSubject.length > 200 ||
    trimmedMessage.length < 10 ||
    trimmedMessage.length > 5000
  ) {
    return res.status(400).json({ message: "Invalid contact form data." });
  }

  try {
    await ContactMessage.create({
      name: trimmedName,
      email: normalizedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    });

    return res.status(201).json({
      status: "success",
      message: "Contact message received.",
    });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return res.status(500).json({ message: "Unable to save contact message." });
  }
};

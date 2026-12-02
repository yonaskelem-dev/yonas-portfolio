import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Button from "@/components/Button";
import { profile } from "@/data/profile";

type StatusKind = "idle" | "error" | "sending" | "success";

const ContactForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [statusKind, setStatusKind] = useState<StatusKind>("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const emailPattern = /^\S+@\S+\.\S+$/;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !emailPattern.test(trimmedEmail) || !trimmedMessage) {
      setStatus("Please enter your name, a valid email address and a message.");
      setStatusKind("error");
      if (!trimmedName) nameRef.current?.focus();
      else if (!emailPattern.test(trimmedEmail)) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setStatus("Sending message...");
    setStatusKind("sending");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("Email sending is not configured. Please email me directly.");
      setStatusKind("error");
      return;
    }

    const subject = `Portfolio enquiry from ${trimmedName}`;
    const body = `Hello Yonas,\n\n${trimmedMessage}\n\nKind regards,\n${trimmedName}\n${trimmedEmail}`;

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: profile.email,
          from_name: trimmedName,
          from_email: trimmedEmail,
          user_email: trimmedEmail,
          reply_to: trimmedEmail,
          name: trimmedName,
          email: trimmedEmail,
          subject,
          message: trimmedMessage,
          body,
        },
        { publicKey },
      );
      setName("");
      setEmail("");
      setMessage("");
      setStatus(
        "Message sent successfully. Thank you — I’ll get back to you soon.",
      );
      setStatusKind("success");
    } catch (error: unknown) {
      console.error("EmailJS send failed:", error);
      setStatus(
        `Sorry, your message couldn't be sent. Please try again or email ${profile.email} directly.`,
      );
      setStatusKind("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        Full name
        <input
          type="text"
          placeholder="Your full name"
          ref={nameRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>
      <label>
        Email address
        <input
          type="email"
          placeholder="you@example.com"
          ref={emailRef}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label>
        Message
        <textarea
          placeholder="Tell me about your project, role or question…"
          ref={messageRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
        />
      </label>
      <Button type="submit" disabled={statusKind === "sending"}>
        Send message
      </Button>
      <p className={`status ${statusKind}`} role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
};

export default ContactForm;

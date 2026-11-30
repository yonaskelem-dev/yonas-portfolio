import React, { useRef, useState } from "react";
import Button from "@/components/Button";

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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

    const subject = `Portfolio enquiry from ${trimmedName}`;
    const body = `Hello Yonas,\n\n${trimmedMessage}\n\nKind regards,\n${trimmedName}\n${trimmedEmail}`;
    window.location.href =
      `mailto:yonaskelem789@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Thank you for your message. Your email app should now open with it ready to send.");
    setStatusKind("success");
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
      <Button type="submit">
        Send message
      </Button>
      <p className={`status ${statusKind}`} role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
};

export default ContactForm;

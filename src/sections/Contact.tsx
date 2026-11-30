import React from "react";
import ContactForm from "@/components/ContactForm";

/**
 * Contact section – matches the reference HTML.
 * Includes an introductory paragraph and the validated ContactForm.
 */
const Contact: React.FC = () => {
  return (
    <section className="contact wrap" id="contact">
      <h2 className="sec-title">Get in touch</h2>
      <p className="intro">
        I’m open to new opportunities and collaborations. Tell me a little about your project or role, and I’ll get back to you as soon as possible.
      </p>
      <ContactForm />
    </section>
  );
};

export default Contact;

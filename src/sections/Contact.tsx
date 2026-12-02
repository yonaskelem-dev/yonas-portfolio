import React from "react";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";

/**
 * Contact section – matches the reference HTML.
 * Includes an introductory paragraph and the validated ContactForm.
 */
const Contact: React.FC = () => {
  return (
    <section className="contact wrap" id="contact">
      <h2 className="sec-title">Get in touch</h2>
      <p className="intro">{profile.contactIntro}</p>
      <ContactForm />
    </section>
  );
};

export default Contact;

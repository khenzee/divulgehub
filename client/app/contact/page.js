import React from "react";
import ContactHero from "@/components/contact/ContactHero";
import ContactContent from "@/components/contact/ContactContent";

export const metadata = {
  title: "Contact Us | DivulgeHub",
  description:
    "Reach out to DivulgeHub directly on WhatsApp for software services, academy enrolment, or startup partnerships.",
};

const ContactPage = () => {
  return (
    <main>
      <ContactHero />
      <ContactContent />
    </main>
  );
};

export default ContactPage;

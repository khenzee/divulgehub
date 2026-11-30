import React from "react";
import Image from "next/image";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-foreground text-white py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-30"
          priority
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <span className="text-caption bg-orange-500 text-foreground px-4 py-1.5 mb-6">
          Contact Us
        </span>
        <h1 className="mb-6">
          Let&apos;s Talk About Your Next Project or Career Step.
        </h1>
        <p className="max-w-2xl opacity-85">
          All enquiries go straight to WhatsApp so you can speak directly with
          our team without waiting on email threads. Fill out the form below to
          start the conversation.
        </p>
      </div>
    </section>
  );
};

export default ContactHero;

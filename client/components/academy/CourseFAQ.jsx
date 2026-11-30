"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const CourseFAQ = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) {
    return null;
  }

  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <span className="text-caption text-accent-green block mb-3">
            Common Questions
          </span>
          <h2 className="mb-4">Everything you need to know before joining.</h2>
          <p className="text-foreground/75">
            Still have a question about schedules, prerequisites, or payment
            plans? Ask us directly in the enrolment form below.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-neutral-300">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-neutral-300">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <h5>{faq.question}</h5>
                  <span className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-10">
                    <p className="text-foreground/75">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CourseFAQ;

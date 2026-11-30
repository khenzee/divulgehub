"use client";
import { ChevronDown } from "lucide-react";
import { useState} from 'react'

const AcademyFAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  const faqs = [
    {
      question: "Do I need prior coding experience to enroll?",
      answer:
        "Our Frontend and Backend tracks are designed for beginners to intermediate learners with foundational computer literacy. The comprehensive Software Engineering track is an intensive immersion ideal for dedicated career-switchers or developers aiming for senior-level engineering.",
    },
    {
      question: "Are the lectures live or pre-recorded?",
      answer:
        "All our core cohorts feature live interactive lectures, pair-programming workshops, and weekly office hours led by senior instructors. All sessions are recorded and archived for on-demand review.",
    },
    {
      question: "How do flexible installment payments work?",
      answer:
        "We offer transparent, interest-free payment plans allowing you to spread your tuition across 2 to 3 installments throughout the duration of your cohort.",
    },
    {
      question: "What is the weekly time commitment?",
      answer:
        "We recommend dedicating 10 to 15 hours per week for 8-week tracks, which includes live classes, coding labs, and project assignments. The 10-month Software Engineering track requires 15 to 20 hours weekly.",
    },
    {
      question: "Will I receive a verified certificate upon completion?",
      answer:
        "Yes! Upon successfully defending your final capstone project and completing the required curriculum coursework, you will receive a verified Divulge Academy certificate and a portfolio review.",
    },
  ];
  return (
    <section className="bg-background py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2 block">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-foreground/75 text-sm sm:text-base leading-relaxed">
            Everything you need to know about enrollment, schedules, and
            learning outcomes.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-neutral-200/80 overflow-hidden shadow-xs transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-heading font-semibold text-base sm:text-lg text-foreground hover:text-orange-600 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-foreground/60 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-orange-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-foreground/75 leading-relaxed border-t border-neutral-100 pt-4">
                    {faq.answer}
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

export default AcademyFAQ;

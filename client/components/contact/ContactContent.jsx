import React from "react";
import { ArrowUpRight, Briefcase, GraduationCap, Handshake, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import WhatsAppForm from "@/components/global/WhatsAppForm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const QUICK_LINKS = [
  {
    icon: Briefcase,
    title: "Agency Services",
    description:
      "Need custom software, a business website, consulting, or AI integration?",
    href: "/services",
    cta: "View Services",
  },
  {
    icon: GraduationCap,
    title: "Divulge Academy",
    description:
      "Looking to enrol in Front-End, Back-End, Full Stack, or Software Engineering?",
    href: "/academy",
    cta: "Explore Courses",
  },
  {
    icon: Handshake,
    title: "Partnership Programme",
    description:
      "Startup founder looking for reduced-cost development under our partnership terms?",
    href: "/partnership",
    cta: "Learn How It Works",
  },
];

const ContactContent = () => {
  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello DivulgeHub, I would like to make an enquiry."
  );

  return (
    <section className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Channel & Quick Navigation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-neutral-200 p-6 sm:p-8">
            <span className="text-caption block mb-2">Direct Channel</span>
            <h3 className="mb-3">Chat on WhatsApp</h3>
            <p className="small-text opacity-80 mb-6">
              Prefer to skip the form? Message us directly on WhatsApp and
              we&apos;ll reply as soon as possible.
            </p>
            <div className="flex items-center gap-3 mb-6 p-4 bg-background border border-neutral-200">
              <Phone className="w-5 h-5 shrink-0" />
              <span className="font-semibold">+234 806 504 3934</span>
            </div>
            <Button
              href={directWhatsAppUrl}
              external
              variant="green"
              size="md"
              className="w-full"
            >
              <span>Message Directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-neutral-200 p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-background border border-neutral-200 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h5 className="mb-1">{item.title}</h5>
                    <p className="small-text opacity-80 mb-3">
                      {item.description}
                    </p>
                    <Button href={item.href} variant="outline" size="sm">
                      <span>{item.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Adaptive WhatsApp Form */}
        <div className="lg:col-span-7">
          <WhatsAppForm defaultType="general" />
        </div>
      </div>
    </section>
  );
};

export default ContactContent;

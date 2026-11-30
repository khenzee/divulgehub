"use client";

import React, { useState } from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";
import { buildWhatsAppUrl, formatEnquiryMessage } from "@/lib/whatsapp";

const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Business Websites",
  "Technical / Product Consulting",
  "AI Integration",
];

const COURSE_OPTIONS = [
  "Front-End Development — ₦200,000 (8 weeks)",
  "Back-End Development — ₦200,000 (8 weeks)",
  "Software Development (Full Stack) — ₦400,000 (16 weeks)",
  "Software Engineering — ₦2,000,000 (10 months)",
];

const WhatsAppForm = ({
  defaultType = "general",
  defaultSubject = "",
  lockType = false,
  heading = "Send a Message on WhatsApp",
  subheading = "Fill in your details below and we will open WhatsApp with your message ready to send.",
  submitLabel = "Continue to WhatsApp",
}) => {
  const [name, setName] = useState("");
  const [type, setType] = useState(defaultType);
  const [service, setService] = useState(
    defaultType === "service" && defaultSubject
      ? defaultSubject
      : SERVICE_OPTIONS[0]
  );
  const [course, setCourse] = useState(
    defaultType === "academy" && defaultSubject
      ? defaultSubject
      : COURSE_OPTIONS[0]
  );
  const [projectName, setProjectName] = useState("");
  const [details, setDetails] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (type === "partnership" && !agreedTerms) return;

    const message = formatEnquiryMessage({
      name: name.trim(),
      type,
      service: type === "service" ? service : "",
      course: type === "academy" ? course : "",
      projectName: type === "partnership" ? projectName.trim() : "",
      details,
    });

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClasses =
    "w-full border border-neutral-300 bg-background px-4 py-3 focus:outline-none focus:border-foreground";

  return (
    <div className="bg-white border border-neutral-200 p-6 sm:p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-5 h-5" />
          <span className="text-caption">WhatsApp Direct</span>
        </div>
        <h4 className="mb-2">{heading}</h4>
        <p className="small-text opacity-80">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="wa-name" className="block small-text font-medium mb-2">
            Your Name
          </label>
          <input
            id="wa-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Chinedu Okafor"
            className={inputClasses}
          />
        </div>

        {!lockType && (
          <div>
            <label
              htmlFor="wa-type"
              className="block small-text font-medium mb-2"
            >
              What are you reaching out about?
            </label>
            <select
              id="wa-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={inputClasses}
            >
              <option value="general">General Enquiry</option>
              <option value="service">Agency Services (Build a Solution)</option>
              <option value="academy">Academy Enrolment</option>
              <option value="partnership">Partnership Programme</option>
            </select>
          </div>
        )}

        {type === "service" && (
          <div>
            <label
              htmlFor="wa-service"
              className="block small-text font-medium mb-2"
            >
              Service Needed
            </label>
            <select
              id="wa-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClasses}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "academy" && (
          <div>
            <label
              htmlFor="wa-course"
              className="block small-text font-medium mb-2"
            >
              Course / Track
            </label>
            <select
              id="wa-course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className={inputClasses}
            >
              {COURSE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "partnership" && (
          <div>
            <label
              htmlFor="wa-project"
              className="block small-text font-medium mb-2"
            >
              Startup or Project Name
            </label>
            <input
              id="wa-project"
              type="text"
              required
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. PayFlow Logistics"
              className={inputClasses}
            />
          </div>
        )}

        <div>
          <label
            htmlFor="wa-details"
            className="block small-text font-medium mb-2"
          >
            {type === "academy"
              ? "Questions or Preferred Schedule (Optional)"
              : type === "partnership"
                ? "Project Scope & Goals"
                : "Project or Message Details"}
          </label>
          <textarea
            id="wa-details"
            rows={4}
            required={type !== "academy"}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={
              type === "academy"
                ? "Ask about start dates, payment plans, or learning requirements..."
                : type === "partnership"
                  ? "Briefly describe what you are building, target users, and launch timeline..."
                  : "Tell us what you are looking to build or how we can help..."
            }
            className={inputClasses}
          />
        </div>

        {type === "partnership" && (
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="mt-1 shrink-0"
            />
            <span className="small-text opacity-80">
              I understand the Partnership Programme terms: public content
              around the build and hiring 2–3 participating students upon
              launch.
            </span>
          </label>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <span>{submitLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Button>

        {submittedUrl && (
          <div className="border border-neutral-200 bg-background p-4">
            <p className="small-text mb-2">
              If WhatsApp did not open automatically, click below to send your
              pre-filled message:
            </p>
            <Button
              href={submittedUrl}
              external
              variant="dark"
              size="sm"
              className="w-full"
            >
              <span>Open WhatsApp Chat</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </form>
    </div>
  );
};

export default WhatsAppForm;

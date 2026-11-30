import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import CourseCard from "../global/CourseCard";

const Academy = () => {
  const programs = [
    {
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      title: "Frontend Development",
      category: "Software",
      description:
        "Learn to build modern, responsive, and interactive web interfaces using industry-standard tools like React and Next.js.",
      price: "₦200,000",
      slug: "frontend-development",
      cta: "Explore Program",
      startDate: "Coming Soon",
      duration: "8 Weeks",
    },
    {
      image:
        "https://images.unsplash.com/photo-1763568258320-c954a19683e3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      title: "Backend Development",
      category: "Software",
      description:
        "Build robust server-side applications, secure APIs, and database architectures that power modern web platforms.",
      price: "₦200,000",
      slug: "backend-development",
      cta: "Explore Program",
      startDate: "Coming Soon",
      duration: "8 Weeks",
    },
    {
      image:
        "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1206&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      title: "Full Stack Development",
      category: "Software",
      description:
        "Master end-to-end web engineering, connecting rich frontend interfaces with scalable backend microservices.",
      price: "₦400,000",
      slug: "full-stack-development",
      cta: "Explore Program",
      startDate: "Coming Soon",
      duration: "16 Weeks",
    },
    {
      image:
        "https://images.unsplash.com/photo-1761122827167-159d1d272313?q=80&w=998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      title: "Software Engineering",
      category: "Software Engineering",
      description:
        "Architect and deploy complex software systems, algorithms, and distributed infrastructure for enterprise and fintech scale.",
      price: "₦2,000,000",
      slug: "software-engineering",
      cta: "Explore Program",
      startDate: "Coming Soon",
      duration: "10 Months",
    },
  ];

  const highlights = [
    "100% project-based curriculum",
    "Direct mentorship from senior engineers",
    "Flexible installment payment options",
  ];

  
  return (
    <section className="relative overflow-hidden bg-accent-green text-foreground">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/patternwhite.png"
          alt="divulge pattern"
          fill
          className="object-cover opacity-20 "
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Value Proposition & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-background mb-3">
              Divulge Academy
            </span>
            <h2 className="mb-4 text-foreground">
              Master tech skills that get you hired.
            </h2>
            <p className="text-foreground text-base sm:text-lg leading-relaxed mb-8">
              Practical, project-driven training designed to take you from
              foundational concepts to production-grade software. Learn the
              skills top engineering teams actually look for.
            </p>

            {/* Value Points */}
            <div className="space-y-3 mb-8">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-background shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/academy"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 text-background border border-foreground px-7 py-3.5 font-semibold hover:bg-orange-500/90 transition-all hover:gap-3 group shadow-xs"
              >
                <span>Explore All Programs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <span className="text-xs text-foreground font-medium">
                Cohort enrollment open
              </span>
            </div>
          </div>

          {/* Right Column: 2x2 Grid with Dividing Borders */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {programs.map((program, index) => (
                <CourseCard
                  key={program.slug || index}
                  program={program}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academy;

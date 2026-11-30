import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";

const AcademyHero = () => {
  return (
    <section className="relative overflow-hidden h-svh bg-foreground text-white">
      {/* Background image pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="divulge pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 sm:py-28 md:py-32 text-center flex flex-col items-center">
        {/* Headline */}
        <h1 className="mb-6 text-white">
          Building Engineers.
          <br />
          <span className="text-orange-500">Unlocking Potential.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-white mb-10 text-balance">
          Practical, project-driven software engineering programs designed to
          bridge the gap between learning and industry demands. Master the
          skills top engineering teams actually look for.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="#programs"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 transition-all group"
          >
            <span>Browse All Programs</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </Link>
          <Link
            href="#"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-7 py-4 backdrop-blur-xs transition-colors border border-white/15"
          >
            <span>Register</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AcademyHero;

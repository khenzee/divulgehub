import React from 'react'
import {
  ArrowRight,
  Sparkles,
 
} from "lucide-react";
import Image from 'next/image'
import Link from 'next/link'

const academyCTA = () => {
  return (
    <div className="p-2 sm:p-4 md:p-6">
      <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-foreground text-white py-16 sm:py-20 md:py-24 px-6 md:px-12 text-center shadow-lg">
        {/* Pattern Background */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/divulgeherobg.png"
            alt="divulge pattern"
            fill
            className="object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next Cohort Starting Soon</span>
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading tracking-tight mb-6 text-white text-balance">
            Ready to Accelerate Your Software Career?
          </h2>

          <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed mb-10 text-balance">
            Seats are strictly capped to ensure personalized 1-on-1 mentorship
            and high-fidelity project reviews. Take the first step today.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href="#programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-sm"
            >
              <span>Choose Your Program</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-7 py-4 rounded-lg backdrop-blur-xs transition-colors border border-white/15"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default academyCTA
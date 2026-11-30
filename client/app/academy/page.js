import AcademyHero from "@/components/academy/AcademyHero";
import AcademyCourses from "@/components/academy/AcademyCourses";
import WhyUs from "@/components/academy/WhyUs";
import Journey from "@/components/academy/Journey";
import Financing from "@/components/academy/Financing";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import AcademyCTA from "@/components/academy/academyCTA";

const AcademyPage = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* 1. HERO SECTION WITH BACKGROUND PATTERN */}
      <AcademyHero />

      {/* 2. PROGRAMS CATALOG SECTION */}
      <AcademyCourses />
      {/* 3. WHY DIVULGE ACADEMY (LEARNING PILLARS) */}

      <WhyUs />
      {/* 4. LEARNING JOURNEY ROADMAP */}
      <Journey />

      {/* 5. TUITION & FINANCING TRANSPARENCY */}

      <Financing />
      {/* 6. FAQ SECTION */}
      <AcademyFAQ />

      {/* 7. FINAL CALL TO ACTION (WITH BACKGROUND PATTERN) */}
      <AcademyCTA />
    </div>
  );
};

export default AcademyPage;

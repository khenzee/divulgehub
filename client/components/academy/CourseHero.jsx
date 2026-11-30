import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  GraduationCap,
  MonitorPlay,
} from "lucide-react";
import Button from "@/components/ui/Button";

const CourseHero = ({ program }) => {
  return (
    <section className="relative overflow-hidden bg-foreground text-white pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-45"
          priority
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <Link
          href="/academy"
          className="small-text inline-flex items-center gap-2 text-white/75 hover:text-white mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all programs</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-caption inline-block bg-accent-green text-foreground px-4 py-2 mb-6">
              {program.shortLabel || program.title}
            </span>
            <h1 className="mb-6">{program.title}</h1>
            <p className="max-w-2xl text-white/80 mb-8">
              {program.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div className="bg-white/10 border border-white/15 px-4 py-3">
                <span className="caption text-white/60 block mb-1">Tuition</span>
                <span className="small-text font-semibold text-accent-green">
                  {program.price}
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 px-4 py-3">
                <span className="caption text-white/60 block mb-1">
                  Duration
                </span>
                <span className="small-text font-semibold inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent-green shrink-0" />
                  {program.duration}
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 px-4 py-3">
                <span className="caption text-white/60 block mb-1">Level</span>
                <span className="small-text font-semibold inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-accent-green shrink-0" />
                  {program.level}
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 px-4 py-3">
                <span className="caption text-white/60 block mb-1">
                  Next Cohort
                </span>
                <span className="small-text font-semibold inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-accent-green shrink-0" />
                  {program.startDate}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="#enrol" variant="green" size="lg">
                Enrol Now
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button href="#curriculum" variant="outline-light" size="lg">
                View Curriculum
              </Button>
            </div>
          </div>

          {/* Instructor Video Slot */}
          <div className="lg:col-span-5">
            <div className="border border-white/20 bg-white/5">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover opacity-35"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6 bg-foreground/45">
                  <div className="w-14 h-14 bg-accent-green text-foreground flex items-center justify-center mb-4">
                    <MonitorPlay className="w-7 h-7" />
                  </div>
                  <h5 className="mb-1">Instructor Course Walkthrough</h5>
                  <p className="small-text text-white/75 max-w-xs">
                    Video overview coming soon — covering what you will learn,
                    the projects you will ship, and how to prepare.
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="small-text text-white/75">
                  {program.format}
                </span>
                <span className="caption text-accent-green">
                  {program.weeklyCommitment}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseHero;

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const CourseCTA = ({ program }) => {
  return (
    <section className="relative overflow-hidden bg-accent-green text-foreground">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/patternwhite.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <span className="text-caption text-foreground block mb-3">
            Tuition & Cohort Access
          </span>
          <h2 className="mb-5">
            Invest {program.price} over {program.duration}.
          </h2>
          <p className="max-w-xl mb-8">
            Spread your tuition with flexible installment plans, get direct
            code feedback, and graduate with real products in your portfolio.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#enrol" variant="dark" size="lg">
              Enrol in {program.title}
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/academy" variant="outline" size="lg">
              Compare All Tracks
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-foreground text-white p-8">
            <span className="text-caption text-accent-green block mb-3">
              What is included
            </span>
            <h4 className="mb-4">{program.title}</h4>
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/15 mb-5">
              <div>
                <span className="caption text-white/60 block mb-1">
                  Program Fee
                </span>
                <p className="font-semibold text-accent-green">
                  {program.price}
                </p>
              </div>
              <div>
                <span className="caption text-white/60 block mb-1">
                  Duration
                </span>
                <p className="font-semibold">{program.duration}</p>
              </div>
            </div>
            <p className="small-text text-white/75">
              Not sure if this track matches your current level? Send us a quick
              message below and we will help you pick the right starting point.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseCTA;

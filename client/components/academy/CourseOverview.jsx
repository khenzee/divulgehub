import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

const CourseOverview = ({ program }) => {
  return (
    <section id="course-details" className="bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7">
          <span className="text-caption text-accent-green block mb-3">
            Course overview
          </span>
          <h2 className="mb-5">
            Learn it. Build with it. Become ready for it.
          </h2>
          <p className="text-foreground/80 mb-8">{program.outcome}</p>

          <div className="space-y-6 mb-8">
            <div className="border-l-2 border-accent-green pl-5">
              <span className="text-caption block mb-2">Who this is for</span>
              <p className="text-foreground/75">{program.audience}</p>
            </div>

            <div className="border-l-2 border-orange-500 pl-5">
              <span className="text-caption block mb-2">Prerequisites</span>
              <p className="text-foreground/75">{program.prerequisites}</p>
            </div>
          </div>

          <div>
            <span className="text-caption block mb-3">
              Core tools & technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {program.skills.map((skill) => (
                <span
                  key={skill}
                  className="small-text bg-white border border-neutral-300 px-3.5 py-2 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white border border-neutral-300 p-6 sm:p-8">
            <span className="text-caption text-accent-green block mb-5">
              Learning format
            </span>
            <ul className="space-y-4">
              {program.formatDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-green shrink-0 mt-0.5" />
                  <span className="small-text">{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-neutral-200 grid grid-cols-2 gap-5">
              <div>
                <span className="caption text-foreground/60 block mb-1">
                  Duration
                </span>
                <p className="font-semibold">{program.duration}</p>
              </div>
              <div>
                <span className="caption text-foreground/60 block mb-1">
                  Weekly Pace
                </span>
                <p className="font-semibold">{program.weeklyCommitment}</p>
              </div>
              <div>
                <span className="caption text-foreground/60 block mb-1">
                  Tuition
                </span>
                <p className="font-semibold">{program.price}</p>
              </div>
              <div>
                <span className="caption text-foreground/60 block mb-1">
                  Payment Plan
                </span>
                <p className="font-semibold">Installments</p>
              </div>
            </div>

            <div className="mt-8">
              <Button href="#enrol" variant="primary" size="md" className="w-full">
                Reserve Your Seat
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;

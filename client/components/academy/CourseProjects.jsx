import Image from "next/image";
import { Hammer } from "lucide-react";

const CourseProjects = ({ program }) => {
  return (
    <section className="relative overflow-hidden bg-foreground text-white">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-30"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <span className="text-caption text-accent-green block mb-3">
              What you will build
            </span>
            <h2>Work you can explain. Products you can show.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-white/75">
              You graduate with real, deployed software — not toy exercises.
              Every project mirrors how engineering teams scope, build, and
              ship products.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/15">
          {program.projects.map((project, index) => (
            <article
              key={project.title}
              className="p-6 sm:p-8 border-r border-b border-white/15 bg-foreground/60 flex flex-col"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-11 h-11 bg-accent-green text-foreground flex items-center justify-center">
                  <Hammer className="w-5 h-5" />
                </div>
                <span className="text-caption text-white/40">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h4 className="mb-3">{project.title}</h4>
              <p className="text-white/75 mb-6">{project.description}</p>

              {project.highlights && (
                <ul className="space-y-2 mt-auto pt-5 border-t border-white/10">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="small-text text-white/80 flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 bg-accent-green shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseProjects;

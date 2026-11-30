const CourseCurriculum = ({ program }) => {
  return (
    <section id="curriculum" className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6">
            <span className="text-caption text-accent-green block mb-3">
              Curriculum
            </span>
            <h2>A clear path through the skills that matter.</h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-foreground/75">
              Every module moves from core concepts to applied engineering,
              building directly toward your final projects.
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-300">
          {program.curriculum.map((module, index) => (
            <article
              key={module.title}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 py-8 border-b border-neutral-300 items-start"
            >
              <div className="md:col-span-2">
                <span className="text-caption text-foreground/50">
                  Module {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-4">
                <h4 className="mb-2">{module.title}</h4>
                {module.summary && (
                  <p className="small-text text-foreground/70">
                    {module.summary}
                  </p>
                )}
              </div>
              <div className="md:col-span-6 flex flex-wrap content-start gap-2 md:justify-end">
                {module.topics.map((topic) => (
                  <span
                    key={topic}
                    className="small-text bg-background border border-neutral-300 px-3.5 py-2"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCurriculum;

const CourseCareers = ({ careers }) => {
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6">
            <span className="text-caption text-accent-green block mb-3">
              Where this can lead
            </span>
            <h2>Picture the future you are building toward.</h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-foreground/75">
              Software engineering opens paths across product teams, fintech,
              infrastructure, mobile apps, consulting, and founding your own
              company.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {careers.map((career, index) => (
            <article
              key={career.title}
              className="bg-white border border-neutral-300 p-6 flex flex-col justify-between gap-6"
            >
              <span className="text-caption text-foreground/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h5 className="mb-2">{career.title}</h5>
                <p className="small-text text-foreground/75">
                  {career.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCareers;

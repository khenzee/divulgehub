import WhatsAppForm from "@/components/global/WhatsAppForm";

const CourseEnquiry = ({ program }) => {
  return (
    <section id="enrol" className="bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-8">
          <span className="text-caption text-accent-green block mb-3">
            Enrolment
          </span>
          <h2 className="mb-5">Ready to take the next step?</h2>
          <p className="text-foreground/75 mb-8">
            Complete your details to open a pre-filled WhatsApp message. Ask
            about cohort dates, installment plans, or complete your enrolment
            directly with the instructor.
          </p>

          <div className="bg-foreground text-white p-6 border border-foreground mb-8">
            <span className="text-caption text-accent-green block mb-2">
              Selected track
            </span>
            <h3 className="mb-2">{program.price}</h3>
            <p className="small-text text-white/75">
              {program.title} · {program.duration} · {program.format}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                1
              </span>
              <div>
                <h5 className="mb-1">Enter your details</h5>
                <p className="small-text text-foreground/65">
                  Your chosen course and tuition are pre-selected for you.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                2
              </span>
              <div>
                <h5 className="mb-1">Send on WhatsApp</h5>
                <p className="small-text text-foreground/65">
                  Review your pre-filled message and tap send to start chatting.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                3
              </span>
              <div>
                <h5 className="mb-1">Confirm your seat</h5>
                <p className="small-text text-foreground/65">
                  Get cohort dates, installment options, and onboarding details.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppForm
            defaultType="academy"
            defaultSubject={`${program.shortLabel || program.title} — ${program.price} (${program.duration})`}
            lockType
            heading={`Enrol in ${program.title}`}
            subheading="Complete the details below and continue directly to WhatsApp."
            submitLabel="Continue to WhatsApp"
          />
        </div>
      </div>
    </section>
  );
};

export default CourseEnquiry;

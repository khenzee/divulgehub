import WhatsAppForm from "@/components/global/WhatsAppForm";

const ServicesEnquiry = () => {
  return (
    <section id="start-project" className="bg-white text-foreground">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-8">
          <span className="text-caption text-accent-green block mb-3">
            Start a conversation
          </span>
          <h2 className="mb-5">Let us know what you need.</h2>
          <p className="text-foreground/75 mb-8">
            Fill in a few details and continue directly to WhatsApp. We will
            reply with an initial assessment and a clear next step — no forms
            to wait on, no inbox to check.
          </p>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                1
              </span>
              <div>
                <h5 className="mb-1">Fill in your details</h5>
                <p className="small-text text-foreground/65">
                  Tell us your name, what you need, and any relevant context.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                2
              </span>
              <div>
                <h5 className="mb-1">Continue to WhatsApp</h5>
                <p className="small-text text-foreground/65">
                  Your details are pre-filled into a WhatsApp message. Just
                  tap send.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 bg-accent-green text-foreground flex items-center justify-center shrink-0 text-caption">
                3
              </span>
              <div>
                <h5 className="mb-1">Get a reply within 24 hours</h5>
                <p className="small-text text-foreground/65">
                  We review your enquiry and respond with an assessment and
                  recommended next step.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppForm
            defaultType="service"
            lockType
            heading="Start a project enquiry"
            subheading="Tell us what you need and continue directly to WhatsApp."
            submitLabel="Continue to WhatsApp"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesEnquiry;

import { ArrowUpRight, CircleCheck } from "lucide-react";
import WhatsAppForm from "@/components/global/WhatsAppForm";

const ELIGIBILITY = [
  "You are a startup founder or an established business.",
  "Your project is a website, web application, or platform of reasonable scale.",
  "You intend to take the product to launch, not leave it as an unshipped concept.",
  "You are prepared to accept both programme commitments described above.",
];

const PartnershipEnquiry = () => {
  return (
    <section id="apply" className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="text-caption text-accent-green block mb-3">
            Eligibility & enquiry
          </span>
          <h2 className="mb-5">Is your project a good fit?</h2>
          <p className="text-foreground/75 mb-7">
            Start with a short project enquiry. We will discuss the scope,
            launch intent, programme terms, and whether the partnership route
            fits before anything is agreed.
          </p>

          <ul className="space-y-4 mb-8">
            {ELIGIBILITY.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CircleCheck className="w-5 h-5 text-accent-green shrink-0" />
                <span className="small-text">{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-l-2 border-accent-green pl-5">
            <span className="text-caption block mb-2">Prefer standard service?</span>
            <p className="small-text text-foreground/70">
              You can still request a regular full-service quote with no
              partnership content or hiring terms.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppForm
            defaultType="partnership"
            lockType
            heading="Enquire about a project"
            subheading="Share a few details. We will open WhatsApp with your enquiry ready for you to review and send."
            submitLabel="Continue to WhatsApp"
          />
          <p className="small-text text-foreground/60 mt-4 flex items-start gap-2">
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5" />
            Submitting opens WhatsApp; your message is only sent when you press
            send there.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PartnershipEnquiry;

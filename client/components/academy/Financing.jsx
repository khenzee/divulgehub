import {
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  Clock,
  Code2,
  Users,
  Award,
  ChevronDown,
  CreditCard,
  Sparkles,
  Layers,
  Terminal,
  ShieldCheck,
  Laptop,
} from "lucide-react";

const Financing = () => {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto bg-background border border-neutral-200/80 p-8 sm:p-12 md:p-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2 block">
            Tuition Transparency
          </span>
          <h2 className="mb-4 text-foreground">
            Flexible Investment Options
          </h2>
          <p className="text-foreground">
            We believe quality tech education should be accessible and
            predictable with zero hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-neutral-200/80 flex flex-col justify-between">
            <div>
              <CreditCard className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-bold font-heading text-foreground mb-1">
                Full Tuition
              </h3>
              <p className="text-xs text-foreground/70 mb-4">
                Pay upfront and secure priority registration for your cohort.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-foreground/80 border-t border-neutral-100 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>Instant seat confirmation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>Zero processing charges</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white rounded-xl border-2 border-orange-500 shadow-sm flex flex-col justify-between relative">
            <span className="absolute -top-3 right-4 bg-orange-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Most Popular
            </span>
            <div>
              <Clock className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-bold font-heading text-foreground mb-1">
                Installment Plan
              </h3>
              <p className="text-xs text-foreground/70 mb-4">
                Split your tuition across 2 to 3 interest-free payments.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-foreground/80 border-t border-neutral-100 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>50% deposit upon enrollment</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>Balance spread during cohort</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white rounded-xl border border-neutral-200/80 flex flex-col justify-between">
            <div>
              <ShieldCheck className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-bold font-heading text-foreground mb-1">
                Corporate Sponsor
              </h3>
              <p className="text-xs text-foreground/70 mb-4">
                Sponsored enrollment for engineering teams and upskilling
                employees.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-foreground/80 border-t border-neutral-100 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>Direct corporate invoicing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-green shrink-0" />
                <span>Custom team onboarding</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Financing;

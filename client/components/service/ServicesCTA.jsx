import Image from "next/image";
import { ArrowUpRight, Handshake } from "lucide-react";
import Button from "@/components/ui/Button";

const ServicesCTA = () => {
  return (
    <section className="relative overflow-hidden bg-accent-green text-foreground">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/patternwhite.png"
          alt="divulge pattern"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Main CTA */}
          <div className="lg:col-span-7">
            <span className="text-caption text-foreground block mb-3">
              Ready to start?
            </span>
            <h2 className="mb-5">
              Tell us what needs to work better.
            </h2>
            <p className="max-w-xl mb-8">
              Share the problem, opportunity, or idea you have in mind. We will
              figure out the right kind of solution together — no commitment, no
              hard sell.
            </p>
            <Button href="#start-project" variant="dark" size="lg">
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Partnership Teaser */}
          <div className="lg:col-span-5">
            <div className="bg-foreground text-white p-8">
              <div className="w-11 h-11 bg-accent-green text-foreground flex items-center justify-center mb-5">
                <Handshake className="w-5 h-5" />
              </div>
              <h4 className="mb-3">
                Building a startup?
              </h4>
              <p className="text-white/75 mb-6">
                Our partnership programme offers reduced-cost development for
                startups in exchange for agreed project publicity and future
                student hiring. Same quality, shared investment.
              </p>
              <Button href="/partnership" variant="outline-light" size="sm">
                View Partnership Programme
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;

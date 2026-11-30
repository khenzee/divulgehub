import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const PartnershipHero = () => {
  return (
    <section className="relative min-h-[560px] md:min-h-[620px] overflow-hidden bg-foreground text-white flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-50"
          priority
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto pt-24">
        <div className="max-w-4xl">
          <span className="text-caption inline-block bg-accent-green text-foreground px-4 py-2 mb-6">
            DivulgeHub Partnership Programme
          </span>
          <h1 className="mb-6 max-w-3xl">
            Build your product for less. Help emerging developers grow.
          </h1>
          <p className="max-w-2xl text-white/80 mb-8">
            Bring us a serious, launch-ready digital product. Our instructor
            and trained Academy students build it with you at a reduced cost,
            in exchange for clear project-sharing and hiring commitments.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#apply" variant="green" size="lg">
              Discuss Your Project
              <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button href="#programme" variant="outline-light" size="lg">
              Understand the Programme
              <ArrowDown className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipHero;

import ServiceCard from "@/components/card/Service";
import { Button } from "@/components/ui/button";

const Services = () => {
  return (
    <section className="bg-primary text-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-background/10 px-3 py-1.5 font-bold text-background text-xs uppercase tracking-wide">
            Grooming & care
          </span>
          <h2 className="mt-4 font-display font-semibold text-4xl">
            A calm, spa-like experience for your pet.
          </h2>
          <p className="mt-4 max-w-md text-background/75">
            Our certified groomers use gentle, hypoallergenic products and take
            the time your animal deserves. No cages, all patience.
          </p>
          <Button className="mt-7 rounded-full" variant="secondary">
            Reserve a slot
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <ServiceCard icon="🛁" price="from $45" title="Bath & trim" />
          <ServiceCard icon="🐾" price="from $20" title="Paw care" />
          <ServiceCard icon="✨" price="from $90" title="Full spa" />
          <ServiceCard icon="🕑" price="openings" title="Same-week" />
        </div>
      </div>
    </section>
  );
};

export default Services;

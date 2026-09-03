import { Button } from "@/components/ui/button";

const Cta = () => {
  return (
    <section>
      <div className="container mx-auto max-w-2xl px-6 py-16">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primary/15 px-3 py-1.5 font-bold text-primary text-xs uppercase tracking-wide">
            Adoption
          </span>
          <h2 className="mt-4 font-display font-semibold text-4xl">
            Find a friend waiting for a home.
          </h2>
          <p className="mt-4 text-foreground/60">
            We partner with local shelters to help match loving pets with loving
            families. Stop by to meet our current residents.
          </p>
          <Button className="mt-7 rounded-full">Meet adoptable pets</Button>
        </div>
      </div>
    </section>
  );
};

export default Cta;

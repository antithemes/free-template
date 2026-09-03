import Image from "next/image";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section>
      <div className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-primary/15 px-3 py-1.5 font-bold text-primary text-xs uppercase tracking-wide">
              Free local delivery this week
            </span>
            <h1 className="mt-5 font-display font-semibold text-5xl leading-[1.05] md:text-6xl">
              Goodness for the pets who make you whole.
            </h1>
            <p className="mt-6 max-w-md text-foreground/60 text-lg">
              Hand-picked food, cozy beds, and a friendly team that treats your
              best friend like family.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                className="rounded-full px-7 py-3.5 font-bold transition hover:brightness-95"
                variant="secondary"
              >
                Shop the store
              </Button>
              <Button variant="outline">See grooming slots</Button>
            </div>
            <div className="mt-10 flex gap-8">
              <div>
                <div className="font-display font-semibold text-3xl">
                  1,200+
                </div>
                <div className="font-medium text-foreground/40 text-sm">
                  happy families
                </div>
              </div>
              <div>
                <div className="font-display font-semibold text-3xl">4.9</div>
                <div className="font-medium text-foreground/40 text-sm">
                  average rating
                </div>
              </div>
              <div>
                <div className="font-display font-semibold text-3xl">12</div>
                <div className="font-medium text-foreground/40 text-sm">
                  years in town
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-auto max-w-lg">
            <div className="rounded-4xl bg-white p-4 shadow-clay hover:-translate-y-1">
              <Image
                alt="A golden retriever and a tabby cat in a warm, cozy pet shop interior with wooden shelves of natural goods."
                className="aspect-4/5 w-full rounded-3xl bg-sage/15 object-cover"
                height={1200}
                preload
                src={
                  "https://images.unsplash.com/photo-1560743641-3914f2c45636?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                }
                width={1024}
              />
            </div>
            <div className="absolute -bottom-5 -left-5 flex animate-bounce items-center gap-3 rounded-2xl bg-white p-4 shadow-lg">
              <div
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full bg-terracotta/15 text-xl"
              >
                🐕
              </div>
              <div>
                <div className="font-bold text-sm">Fresh barks today</div>
                <div className="text-foreground/40 text-xs">
                  30 new arrivals
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

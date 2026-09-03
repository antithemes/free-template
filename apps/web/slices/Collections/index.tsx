import { IconArrowNarrowRight } from "@tabler/icons-react";
import CategoryCard from "@/components/card/Category";
import { Button } from "@/components/ui/button";

const Collections = () => {
  return (
    <section>
      <div className="container mx-auto px-4 py-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display font-semibold text-4xl">
              Shop by category
            </h2>
            <p className="mt-2 text-ink/60">
              Everything your companion needs, thoughtfully organized.
            </p>
          </div>
          <Button className="hidden sm:flex">
            Browse everything <IconArrowNarrowRight />
          </Button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <CategoryCard
            bg="bg-sage/15"
            cta="128 items"
            description="Fresh, grain-free & local"
            icon="🥣"
            title="Food & Treats"
          />
          <CategoryCard
            bg="bg-terracotta/10"
            cta="46 items"
            description="Naps, elevated to art"
            icon="🛏️"
            title="Cozy Beds"
          />
          <CategoryCard
            bg="bg-sage/15"
            cta="92 items"
            description="Hours of happy fetch"
            icon="🦴"
            title="Toys & Play"
          />
          <CategoryCard
            bg="bg-terracotta/10"
            cta="Book now"
            description="By appointment only"
            icon="✂️"
            title="Grooming"
          />
        </div>
      </div>
    </section>
  );
};

export default Collections;

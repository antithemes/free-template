import { Button } from "@/components/ui/button";

const FeaturedProducts = () => {
  return (
    <section className="border-foreground/10 border-y">
      <div className="container mx-auto px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-secondary/10 px-3 py-1.5 font-bold text-secondary text-xs uppercase tracking-wide">
              Featured
            </span>
            <h2 className="mt-4 font-display font-semibold text-4xl">
              Loved by our regulars
            </h2>
            <p className="mt-2 text-foreground/60">
              A handful of favorites, ready to add to your basket.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
            <div
              aria-hidden="true"
              className="mb-6 grid aspect-square w-full place-items-center rounded-xl bg-sage/15 text-5xl outline-1 outline-black/5 -outline-offset-1"
            >
              {/* Product Image */}
            </div>
            <h3 className="mb-2 font-display font-semibold text-xl">
              Whiskas Tuna/Salmon
            </h3>
            <div className="mt-1 text-foreground/60 text-sm">
              1 sachet . 500g
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-display font-semibold text-lg text-primary">
                {Intl.NumberFormat("en-US", {
                  currency: "USD",
                  maximumFractionDigits: 0,
                  minimumFractionDigits: 0,
                  style: "currency",
                }).format(64)}
              </span>
              <Button
                aria-label={"Add to basket"}
                className={
                  "cursor-pointer rounded-full px-4 py-2 font-bold text-background text-sm"
                }
                variant={"secondary"}
              >
                {"Add to cart"}
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

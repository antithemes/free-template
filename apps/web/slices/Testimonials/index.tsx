import Ratings from "@/components/ratings";

const REVIEWS = [
  {
    initials: "MP",
    name: "Maya Prasetyo",
    quote:
      "The grooming team treats Biscuit like family. He actually pulls me toward the door now — that says everything.",
    rating: 5,
    role: "Mum to Biscuit, a corgi",
  },
  {
    initials: "DO",
    name: "Daniel Okoye",
    quote:
      "They helped me switch my senior cat to a new food without any drama. Real advice, no upselling, ever.",
    rating: 5,
    role: "Two cats, one very loud parrot",
  },
  {
    initials: "SA",
    name: "Sofia Almeida",
    quote:
      "We met our rescue pup through their shelter partner wall. Two years on and they still ask how she's doing.",
    rating: 4,
    role: "Adopted Juniper here in 2024",
  },
];

const Testimonials = () => {
  return (
    <section className="border-foreground/5 border-y" id="reviews">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primary/15 px-3 py-1.5 font-bold text-primary text-xs uppercase tracking-wide">
            Reviews
          </span>
          <h2 className="mt-4 font-display font-semibold text-4xl">
            Loved by the neighbourhood
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3 text-foreground/60">
            <Ratings rating={5} />
            <span className="font-semibold text-sm">
              4.9 average from 1,280 local reviews
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              className="flex flex-col gap-4 rounded-3xl bg-background p-7 shadow-sm"
              key={review.name}
            >
              <Ratings rating={review.rating} />
              <blockquote className="font-display text-lg leading-snug">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-2">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-sage/25 font-bold text-primary text-sm">
                  {review.initials}
                </div>
                <div>
                  <div className="font-bold text-sm">{review.name}</div>
                  <div className="text-foreground/55 text-xs">
                    {review.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

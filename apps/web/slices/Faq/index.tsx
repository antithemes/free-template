import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    a: "Most puppies and kittens do best with three to four small meals a day until about six months old, then two meals daily. We're happy to build a feeding plan around your pet's breed and weight in store.",
    q: "How often should I feed my puppy or kitten?",
  },
  {
    a: "Transition over 7-10 days: start with 25% new food, then move to 50%, 75%, and finally 100%. A slow change avoids upset stomachs and helps picky eaters accept the new flavor.",
    q: "How do I switch my pet to a new food?",
  },
  {
    a: "Short-coated breeds usually need a bath and tidy every 6-8 weeks, while double-coated or curly breeds do best every 4-6 weeks. Nail trims are typically every 3-4 weeks regardless of coat.",
    q: "How often does my dog need grooming?",
  },
  {
    a: "Yes — we deliver free within 5 miles on orders over $40, usually the same day if you order before 2pm. Anything further ships within two business days.",
    q: "Do you offer local delivery?",
  },
  {
    a: "Absolutely. Bring it back within 30 days, opened or not, with your receipt and we'll swap it or refund you. We'd rather find the right fit than sell the wrong thing.",
    q: "Can I return an item my pet didn't like?",
  },
];

const Faq = () => {
  return (
    <section className="border-foreground/5 border-y bg-background/60">
      <div className="container mx-auto max-w-3xl px-6 py-16">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primary/15 px-3 py-1.5 font-bold text-primary text-xs uppercase tracking-wide">
            Pet care FAQ
          </span>
          <h2 className="mt-4 font-display font-semibold text-4xl">
            Questions we hear every day
          </h2>
          <p className="mt-3 text-foreground/60">
            Practical answers from our team — and there's always more advice
            waiting in store.
          </p>
        </div>

        <Accordion className="mt-9 space-y-3">
          {FAQS.map((faq, index) => (
            <AccordionItem
              className="rounded-2xl border-none bg-white px-5 shadow-sm"
              key={faq.q}
              value={`item-${index}`}
            >
              <AccordionTrigger className="cursor-pointer text-left font-display font-semibold text-lg hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-foreground/70 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;

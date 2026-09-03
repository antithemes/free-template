import { Button } from "@/components/ui/button";

const StoreLocation = () => {
  return (
    <section className="bg-primary text-background" id="locator">
      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-background/15 px-3 py-1.5 font-bold text-xs uppercase tracking-wide">
              Store locator
            </span>
            <h2 className="mt-4 font-display font-semibold text-4xl">
              Come say hello in person
            </h2>
            <p className="mt-4 text-background/75 leading-relaxed">
              Free parking behind the shop, water bowls at the door, and treats
              for every good dog who walks in.
            </p>

            <dl className="mt-7 space-y-4 text-sm">
              <div className="flex gap-3">
                <span aria-hidden="true">📍</span>
                <div>
                  <dt className="font-bold">Address</dt>
                  <dd className="text-background/75">
                    {"128 Willowbrook Lane, Riverside District"}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <span aria-hidden="true">🕘</span>
                <div>
                  <dt className="font-bold">Opening hours</dt>
                  <dd className="text-background/75">
                    Mon-Sat 9am-7pm · Sunday 10am-4pm
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <span aria-hidden="true">☎️</span>
                <div>
                  <dt className="font-bold">Phone</dt>
                  <dd className="text-background/75">(555) 018-2240</dd>
                </div>
              </div>
            </dl>

            <Button className="mt-8 rounded-full" variant="secondary">
              Get directions
            </Button>
          </div>

          <div className="aspect-4/3 overflow-hidden rounded-3xl bg-background/10 shadow-lg">
            <iframe
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1385%2C51.5045%2C-0.1105%2C51.5175&layer=mapnik&marker=51.511%2C-0.1245"
              title="Map showing Fern & Fetch pet shop location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreLocation;

"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(event.target.value);
    },
    []
  );

  return (
    <section id="newsletter">
      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-background md:px-14">
          <span className="inline-block rounded-full bg-background/10 px-3 py-1.5 font-bold text-xs uppercase tracking-wide">
            Newsletter
          </span>
          <h2 className="mt-4 font-display font-semibold text-4xl">
            Treats for your inbox
          </h2>
          <p className="mx-auto mt-3 max-w-md text-background/75">
            Seasonal care tips, new arrivals, and the occasional puppy photo.
            One email a month, never more.
          </p>

          {subscribed ? (
            <p className="mt-4 text-background/75">
              Thanks for subscribing! We'll be in touch soon.
            </p>
          ) : (
            <form
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={handleSubmit}
            >
              <Label className="sr-only" htmlFor="newsletter-email">
                Email address
              </Label>
              <Input
                className="flex-1 rounded-full border-2 px-5 py-3.5 text-white outline-none placeholder:text-white/60"
                id="newsletter-email"
                onChange={handleChange}
                placeholder="you@example.com"
                required
                type="email"
                value={email}
              />
              <Button
                className="rounded-full"
                type="submit"
                variant="secondary"
              >
                Sign me up
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

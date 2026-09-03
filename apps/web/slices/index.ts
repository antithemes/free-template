import dynamic from "next/dynamic";
import Hero from "./Hero";

const Slices = {
  Collections: dynamic(() => import("./Collections")),
  Cta: dynamic(() => import("./Cta")),
  Faq: dynamic(() => import("./Faq")),
  FeaturedProducts: dynamic(() => import("./FeaturedProducts")),
  Hero,
  Newsletter: dynamic(() => import("./Newsletter")),
  Services: dynamic(() => import("./Services")),
  StoreLocation: dynamic(() => import("./StoreLocation")),
  Testimonials: dynamic(() => import("./Testimonials")),
};

export { Slices };

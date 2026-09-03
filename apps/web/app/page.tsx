import "@/themes/pawsitive.css";
import { Slices } from "@/slices";

export default function Home() {
  return (
    <main className="theme-pawsitive">
      <Slices.Hero />
      <Slices.Collections />
      <Slices.FeaturedProducts />
      <Slices.Services />
      <Slices.Cta />
      <Slices.Testimonials />
      <Slices.Faq />
      <Slices.Newsletter />
      <Slices.StoreLocation />
    </main>
  );
}

import "@/themes/pawsitive.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Slices } from "@/slices";

export default function Home() {
  return (
    <div className="theme-pawsitive">
      <Navbar />
      <main>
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
      <Footer />
    </div>
  );
}

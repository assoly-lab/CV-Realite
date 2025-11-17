import ContactUs from "./components/home/ContactUs";
import Hero from "./components/home/hero";
import OurCoaches from "./components/home/OurCoaches";
import { OurServices } from "./components/home/OurServices";
import Pricing from "./components/home/Pricing";
import Testimonials from "./components/home/Testimonials";

export default function Home() {
  return (
      <main className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <Hero /> 
        <OurServices />
        <OurCoaches />
        <Pricing />
        <Testimonials />
        <ContactUs />
      </main>
  );
}

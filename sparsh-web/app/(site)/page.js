import About from "@/components/sections/home/About";
import Donation from "@/components/sections/home/Donation";
import Faq from "@/components/sections/home/Faq";
import Hero from "@/components/sections/home/Hero";
import Donors from "@/components/sections/home/Donors";
import HowItWorks from "@/components/sections/home/HowItWorks";
import Impact from "@/components/sections/home/Impact";
import Initiatives from "@/components/sections/home/Initiatives";
import Stories from "@/components/sections/home/Stories";
import Team from "@/components/sections/home/Team";
import Testimonials from "@/components/sections/home/Testimonials";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Sparsh Trust - One Act of Kindness Can Create a Lifetime of Impact",
  description:
    "Sparsh Trust supports initiatives that uplift lives, strengthen communities and create meaningful impact across human and animal welfare.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Initiatives />
      <Impact />
      <Stories />
      <Team />
      <Testimonials />
      <Donors />
      <Donation />
      <HowItWorks />
      <Faq />
    </main>
  );
}

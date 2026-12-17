import About from "@/components/home/About";
import Donation from "@/components/home/Donation";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Donors from "@/components/home/Donors";
import HowItWorks from "@/components/home/HowItWorks";
import Impact from "@/components/home/Impact";
import Initiatives from "@/components/home/Initiatives";
import Stories from "@/components/home/Stories";
import Team from "@/components/home/Team";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import Testimonials from "@/components/home/Testimonials";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Sparsh Trust - One Act of Kindness Can Create a Lifetime of Impact",
  description:
    "Sparsh Trust supports initiatives that uplift lives, strengthen communities and create meaningful impact across human and animal welfare.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <OrganizationJsonLd />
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
      <Faq page="home" />
    </main>
  );
}

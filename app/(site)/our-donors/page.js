import Donation from "@/components/home/Donation";
import Faq from "@/components/home/Faq";
import HowItWorks from "@/components/home/HowItWorks";
import DonorGrid from "@/components/donors/DonorGrid";
import PageHero from "@/components/ui/PageHero";
import { donorsHero } from "@/lib/content/donors";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Our Donors - Sparsh Trust",
  description:
    "The individuals, partners and organisations whose compassion helps Sparsh Trust create meaningful and sustainable impact across every initiative.",
  path: "/our-donors",
});

export default function OurDonors() {
  return (
    <main>
      <PageHero id="donors-hero-title" title={donorsHero.title} text={donorsHero.text} />
      <DonorGrid />
      <Donation />
      <HowItWorks />
      <Faq page="donors" />
    </main>
  );
}

import { testimonials } from "@/lib/content/home";
import { getTestimonials } from "@/sanity/lib/testimonials";
import TestimonialSlider from "./TestimonialSlider";

export default async function Testimonials() {
  return <TestimonialSlider badge={testimonials.badge} items={await getTestimonials()} />;
}

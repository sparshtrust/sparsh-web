import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/lib/content/legal";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Terms & Conditions - Sparsh Trust",
  description: "The terms that apply when you use the Sparsh Trust website, including donations, content use and liability.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditions() {
  return <LegalPage id="terms-title" doc={terms} />;
}

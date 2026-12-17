import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/lib/content/legal";
import { buildMetadata } from "@/lib/metadata";
import { getSiteContact } from "@/sanity/lib/siteContact";

export const generateMetadata = () =>
  buildMetadata({
  title: "Terms & Conditions - Sparsh Trust",
  description: "The terms that apply when you use the Sparsh Trust website, including donations, content use and liability.",
  path: "/terms-and-conditions",
});

export default async function TermsAndConditions() {
  const { email } = await getSiteContact();
  return <LegalPage id="terms-title" doc={terms} email={email} />;
}

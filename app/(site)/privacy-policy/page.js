import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/lib/content/legal";
import { buildMetadata } from "@/lib/metadata";
import { getSiteContact } from "@/sanity/lib/siteContact";

export const generateMetadata = () =>
  buildMetadata({
  title: "Privacy Policy - Sparsh Trust",
  description: "How Sparsh Trust collects, uses and protects the personal information you share through this website, and your rights over it.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicy() {
  const { email } = await getSiteContact();
  return <LegalPage id="privacy-title" doc={privacyPolicy} email={email} />;
}

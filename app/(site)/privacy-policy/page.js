import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/lib/content/legal";
import { buildMetadata } from "@/lib/metadata";

export const generateMetadata = () =>
  buildMetadata({
  title: "Privacy Policy - Sparsh Trust",
  description: "How Sparsh Trust collects, uses and protects the personal information you share through this website, and your rights over it.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return <LegalPage id="privacy-title" doc={privacyPolicy} />;
}

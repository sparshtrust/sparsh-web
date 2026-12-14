import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NotFoundContent, { notFoundMetadata } from "@/components/layout/NotFoundContent";

export const metadata = notFoundMetadata;

// Rendered for every unknown URL. It lives outside the (site) layout, so it adds the header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <NotFoundContent />
      <Footer />
    </>
  );
}

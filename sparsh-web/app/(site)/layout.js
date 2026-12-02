import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

// Public site layout (everything except the Sanity Studio at /admin): fixed header + footer on every page.
export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

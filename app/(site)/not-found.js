import NotFoundContent, { notFoundMetadata } from "@/components/layout/NotFoundContent";

export const metadata = notFoundMetadata;

// notFound() from a page inside the site (e.g. an unknown initiative): the site layout already has the header and footer.
export default function SiteNotFound() {
  return <NotFoundContent />;
}

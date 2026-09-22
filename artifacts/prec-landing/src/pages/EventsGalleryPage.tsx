import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { EventsGallery } from "@/components/sections/EventsGallery";
import { ROUTE_METADATA } from "@/lib/seo";

export default function EventsGalleryPage() {
  return (
    <StandalonePageLayout metadata={ROUTE_METADATA["/events-gallery"]}>
      <EventsGallery />
    </StandalonePageLayout>
  );
}
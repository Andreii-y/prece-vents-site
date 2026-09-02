import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { EventsGallery } from "@/components/sections/EventsGallery";

export default function EventsGalleryPage() {
  return (
    <StandalonePageLayout title="Events Gallery — PhREC 2026">
      <EventsGallery />
    </StandalonePageLayout>
  );
}
import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { Sponsors } from "@/components/sections/Sponsors";
import { ROUTE_METADATA } from "@/lib/seo";

export default function PreviousSponsorsPage() {
  return (
    <StandalonePageLayout metadata={ROUTE_METADATA["/previous-sponsors"]}>
      <Sponsors />
    </StandalonePageLayout>
  );
}
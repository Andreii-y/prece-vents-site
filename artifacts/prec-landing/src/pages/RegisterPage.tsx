import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { Registration } from "@/components/sections/Registration";
import { ROUTE_METADATA } from "@/lib/seo";

export default function RegisterPage() {
  return (
    <StandalonePageLayout metadata={ROUTE_METADATA["/register"]}>
      <Registration />
    </StandalonePageLayout>
  );
}
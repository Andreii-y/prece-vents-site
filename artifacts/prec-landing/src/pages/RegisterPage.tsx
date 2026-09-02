import { StandalonePageLayout } from "@/components/layout/StandalonePageLayout";
import { Registration } from "@/components/sections/Registration";

export default function RegisterPage() {
  return (
    <StandalonePageLayout title="Register — PhREC 2026">
      <Registration />
    </StandalonePageLayout>
  );
}
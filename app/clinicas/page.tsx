import { LandingPage, landingMetadata } from "@/components/site/landing-page";

export const metadata = landingMetadata("clinicas");

export default function ClinicasPage() {
  return <LandingPage id="clinicas" />;
}

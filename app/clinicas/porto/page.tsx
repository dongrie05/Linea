import { LandingPage, landingMetadata } from "@/components/site/landing-page";

export const metadata = landingMetadata("porto");

export default function PortoPage() {
  return <LandingPage id="porto" />;
}

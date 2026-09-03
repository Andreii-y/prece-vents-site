import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { MessagePresident } from "@/components/sections/MessagePresident";
import { MessageSenator } from "@/components/sections/MessageSenator";
import { EventHighlights } from "@/components/sections/EventHighlights";
import { ConfirmedSpeaker } from "@/components/sections/ConfirmedSpeaker";
import { ConfirmedSponsors } from "@/components/sections/ConfirmedSponsors";
import { ConfirmedEventSupporters } from "@/components/sections/ConfirmedEventSupporters";
import {
  EventsGalleryTeaser,
  PreRegistrationTeaser,
  PreviousSponsorsTeaser,
  RegistrationTeaser,
} from "@/components/sections/HomeTeasers";
import { Speakers } from "@/components/sections/Speakers";
import { PastEvents } from "@/components/sections/PastEvents";
import { DirectInsights } from "@/components/sections/DirectInsights";
import { ExperienceMore } from "@/components/sections/ExperienceMore";
import { ExhibitionShowcase } from "@/components/sections/ExhibitionShowcase";
import { StrongCta } from "@/components/sections/StrongCta";

export default function Home() {
  useEffect(() => {
    const scrollTarget = new URLSearchParams(window.location.search).get(
      "scroll",
    );

    if (!scrollTarget) {
      return;
    }

    window.requestAnimationFrame(() => {
      document.getElementById(scrollTarget)?.scrollIntoView({
        behavior: "smooth",
      });
      window.history.replaceState(null, "", "/");
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Introduction />
        <DirectInsights />
        <ExperienceMore />
        <ExhibitionShowcase />
        <StrongCta />

        <RegistrationTeaser />
        <ConfirmedSponsors />
        <ConfirmedEventSupporters />

        <EventHighlights />
        <PreRegistrationTeaser />
        <MessagePresident />
        <MessageSenator />
        <Speakers />
        <PreviousSponsorsTeaser />
        <EventsGalleryTeaser />
        <PastEvents />
      </main>

      <Footer />
    </div>
  );
}

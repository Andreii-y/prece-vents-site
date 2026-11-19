import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/fifth-edition/Hero";
import { Introduction } from "@/components/sections/fifth-edition/Introduction";
import { MessagePresident } from "@/components/sections/fifth-edition/MessagePresident";
import { MessageSenator } from "@/components/sections/fifth-edition/MessageSenator";
import { EventHighlights } from "@/components/sections/fifth-edition/EventHighlights";
import { ConfirmedSpeaker } from "@/components/sections/fifth-edition/ConfirmedSpeaker";
import { ConfirmedSponsors } from "@/components/sections/fifth-edition/ConfirmedSponsors";
import { ConfirmedEventSupporters } from "@/components/sections/fifth-edition/ConfirmedEventSupporters";
import {
  EventsGalleryTeaser,
  PreRegistrationTeaser,
  PreviousSponsorsTeaser,
} from "@/components/sections/fifth-edition/HomeTeasers";
import { Speakers } from "@/components/sections/fifth-edition/Speakers";
import { PastEvents } from "@/components/sections/fifth-edition/PastEvents";
import { ExperienceMore } from "@/components/sections/fifth-edition/ExperienceMore";
import { StrongCta } from "@/components/sections/fifth-edition/StrongCta";
import { MessagePhilreca } from "@/components/sections/fifth-edition/MessagePhilreca";
import { applyRouteMetadata, ROUTE_METADATA } from "@/lib/seo";

export default function FifthEditionPage() {
  useEffect(() => {
    applyRouteMetadata(ROUTE_METADATA["/"]);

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
        <ExperienceMore />
        <StrongCta />

        <ConfirmedSponsors />
        <ConfirmedEventSupporters />
        <MessagePhilreca />

        <EventHighlights />
        <MessagePresident />
        <MessageSenator />
        <Speakers />
        <PreviousSponsorsTeaser />
        <EventsGalleryTeaser />
        <PreRegistrationTeaser />
        <PastEvents />
      </main>

      <Footer />
    </div>
  );
}

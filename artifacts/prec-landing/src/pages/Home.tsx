import { useEffect } from "react";
import { Link } from "wouter";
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
} from "@/components/sections/HomeTeasers";
import { Speakers } from "@/components/sections/Speakers";
import { PastEvents } from "@/components/sections/PastEvents";
import { ExperienceMore } from "@/components/sections/ExperienceMore";
import { StrongCta } from "@/components/sections/StrongCta";
import { MessagePhilreca } from "@/components/sections/MessagePhilreca";
import { applyRouteMetadata, ROUTE_METADATA } from "@/lib/seo";

export default function Home() {
  useEffect(() => {
    applyRouteMetadata(ROUTE_METADATA["/4th-edition"]);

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
      window.history.replaceState(null, "", "/4th-edition");
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="bg-dark-teal px-4 pb-4 pt-28 text-center">
          <Link
            href="/"
            className="inline-flex font-semibold text-gold underline underline-offset-4 hover:text-white"
          >
            Visit the 5th Edition →
          </Link>
        </div>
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

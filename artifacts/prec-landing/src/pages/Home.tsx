import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { MessagePresident } from "@/components/sections/MessagePresident";
import { MessageSenator } from "@/components/sections/MessageSenator";
import { EventHighlights } from "@/components/sections/EventHighlights";
import { Registration } from "@/components/sections/Registration";
import { Speakers } from "@/components/sections/Speakers";
import { Sponsors } from "@/components/sections/Sponsors";
import { PastEvents } from "@/components/sections/PastEvents";
import { EventsGallery } from "@/components/sections/EventsGallery";
import { Supporters } from "@/components/sections/Supporters";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Introduction />
        <Sponsors />
        <Supporters />

        <EventHighlights />
        <Registration />
        <MessagePresident />
        <MessageSenator />
        <Speakers />
        <EventsGallery />
        <PastEvents />
      </main>

      <Footer />
    </div>
  );
}

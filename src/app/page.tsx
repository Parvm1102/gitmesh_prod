import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero";
import EventTimeline from "@/components/sections/event-timeline";
import KeynoteSpeakers from "@/components/sections/keynote-speakers";
import EventSponsors from "@/components/sections/event-sponsors";
import SponsorTiers from "@/components/sections/sponsor-tiers";
import ParticipatingCommunities from "@/components/sections/participating-communities";
import Footer from "@/components/sections/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <HeroSection />
        
        <div className="bg-primary py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <EventTimeline />
              </div>
                <div className="lg:order-1 flex justify-center">
                <div className="w-full max-w-md">
                  <video
                  className="w-full h-auto object-contain rounded-lg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  >
                  <source
                    src="https://www.w3schools.com/html/mov_bbb.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <KeynoteSpeakers />
        
        <SponsorTiers />
        
        <ParticipatingCommunities />
      </main>
      
      <Footer />
    </div>
  );
}
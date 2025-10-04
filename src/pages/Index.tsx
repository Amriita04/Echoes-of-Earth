import { HeroSection } from "@/components/HeroSection";
import { VRPreview } from "@/components/VRPreview";
import { DataExplorer } from "@/components/DataExplorer";
import { LiveDataFeed } from "@/components/LiveDataFeed";
import { StoryModule } from "@/components/StoryModule";
import { BehindTheScenes } from "@/components/BehindTheScenes";
import { AccessibilitySection } from "@/components/AccessibilitySection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      
      <VRPreview />
      
      <DataExplorer />
      
      <LiveDataFeed />
      
      {/* Story Modules */}
      <div id="stories">
      <StoryModule
        title="The Breathing Ocean"
        subtitle="PACE: Plankton, Aerosol, Cloud, ocean Ecosystem"
        description="Witness the invisible breath of our oceans. Phytoplankton, microscopic organisms responsible for half the oxygen we breathe, create spectacular blooms visible from space. PACE satellite data reveals these living patterns, showing how ocean health directly impacts our atmosphere and climate."
        dataSource="NASA PACE Mission"
        imagePosition="left"
        gradient="bg-gradient-ocean"
        videoUrl="https://www.youtube.com/embed/JyjjiEQq6uI?si=P84C85U7NSg8xqWH"
      />
      
      <StoryModule
        title="Currents of Change"
        subtitle="SWOT: Surface Water and Ocean Topography"
        description="Follow the rivers in the sea. Ocean currents transport heat, nutrients, and life across our planet. SWOT's precision measurements reveal how these liquid highways are shifting with climate change, affecting weather patterns, sea levels, and marine ecosystems worldwide."
        dataSource="NASA SWOT Mission"
        imagePosition="right"
        gradient="bg-gradient-atmosphere"
        videoUrl="/src/components/WhatsApp Video 2025-10-04 at 21.53.52_28862070.mp4"
      />
      
      <StoryModule
        title="Frozen Signals"
        subtitle="ICESat-2 & GRACE-FO: Ice and Gravity"
        description="Listen to the ice sheets speak. Polar ice holds Earth's climate history and shapes our future. ICESat-2 laser pulses and GRACE-FO gravity measurements track every meter of melt, showing us the accelerating transformation of our frozen frontiers and their impact on rising seas."
        dataSource="NASA ICESat-2 & GRACE-FO"
        imagePosition="left"
        gradient="bg-gradient-aurora"
        videoUrl="/src/components/Recording 2025-10-04 204956.mp4"
      />
      </div>
      
      <BehindTheScenes />
      
      <AccessibilitySection />
      
      <Footer />
    </div>
  );
};

export default Index;

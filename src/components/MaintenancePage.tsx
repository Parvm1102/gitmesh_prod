import Image from 'next/image';
import LightRays from '@/components/ui/LiquidEther';

const MaintenancePage = () => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-brand-black">
      {/* Liquid Ether Background Animation */}
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.2}
          lightSpread={0.6}
          rayLength={1.0}
          followMouse={true}
          mouseInfluence={0.08}
          noiseAmount={0.05}
          distortion={0.03}
          className="maintenance-rays"
        />
      </div>

      {/* Maintenance Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-8 p-6 text-center">
        {/* GitMesh Logo */}
        <div className="mb-4">
          <Image
            src="/gitmesh.png"
            alt="GitMesh Logo"
            width={600}
            height={80}
            className="h-auto w-full max-w-[200px] md:max-w-md lg:max-w-lg"
            priority
          />
        </div>

        {/* Maintenance Message */}
        <div className="rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 backdrop-blur-sm p-8 max-w-2xl">
          <div className="flex flex-col items-center gap-4">
            {/* Icon */}
            <div className="text-6xl md:text-7xl animate-pulse">
              🚧
            </div>
            
            {/* Main Message */}
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-orange-400 mb-2">
            Scheduled Maintenance in Progress
            </h1>
            
            {/* Description */}
            <div className="space-y-3 text-white/90">
              <p className="text-lg md:text-xl font-medium">
                GitMesh is currently under maintenance by our developers.
              </p>
              <p className="text-base md:text-lg">
                We’re updating the branding for the open-source version.
              </p>
              <p className="text-sm md:text-base text-white/70">
                We'll be back online soon! Thank you for your patience. ⚡
              </p>
            </div>

            {/* Animated Status Indicator */}
            <div className="flex items-center gap-2 mt-4">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
              <span className="text-sm text-orange-400 font-medium">
                Working on updates...
              </span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center text-white/60 text-sm max-w-md">
          <p>
            This maintenance is intentional and temporary. 
            Follow us for updates or try again in a few minutes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MaintenancePage;

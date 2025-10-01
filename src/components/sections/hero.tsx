import Image from 'next/image';
import LightRays from '@/components/ui/LiquidEther';

const HeroSection = () => {
  return (
    <section
      id="hero-banner"
      className="relative flex min-h-screen w-full items-center justify-center bg-brand-black p-2 pt-20 md:p-4 md:pt-4"
    >
      {/* Liquid Ether Cursor Animation - positioned absolutely behind content */}
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>

      {/* Mobile-first responsive container */}
      <div className="relative z-10 w-full max-w-7xl">

        {/* Overlay content with improved mobile responsiveness */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg bg-black/10 p-2 md:gap-6 md:p-6 lg:gap-8 lg:p-8">
          <Image
            src="/gitmesh.png"
            alt="GitMesh Logo"
            width={800}
            height={100}
            className="h-auto w-full max-w-[140px] md:max-w-sm lg:max-w-lg xl:max-w-xl"
          />
          <div className="flex w-full flex-col items-center justify-center gap-2 md:gap-6">
            <a
              href="https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full max-w-[200px] items-center justify-center gap-1 rounded-full border border-black bg-brand-green px-2 py-1 text-center text-xs no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-green/90 hover:shadow-md md:w-auto md:max-w-none md:gap-3 md:px-6 md:py-3 md:text-base"
            >
              <span className="font-sans font-medium text-black">
                View on GitHub
              </span>
              <span className="flex h-3 w-3 items-center justify-center rounded-full border border-black bg-white transition-transform duration-300 group-hover:rotate-45 md:h-7 md:w-7">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                  alt="arrow icon"
                  width={4}
                  height={4}
                  className="md:h-3 md:w-3"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
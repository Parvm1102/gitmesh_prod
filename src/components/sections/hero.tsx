import Image from 'next/image';

const HeroSection = () => {
  return (
    // 1. This section now centers everything on the page
    <section
      id="hero-banner"
      className="flex min-h-screen w-full items-center justify-center bg-brand-black p-4"
    >
      {/* 2. This relative container holds both the GIF and the content on top */}
      <div className="relative">
        <Image
          src="/gitmesh_bg.gif"
          alt="GitMesh open-source"
          // 3. Set the exact width and height of your GIF here
          width={2000}
          height={560}
          className="rounded-lg" // Optional: for rounded corners
          quality={100}
          priority
          unoptimized // Prevents Next.js from trying to optimize animated GIFs
        />

        {/* 4. This div is positioned absolutely to overlay the content on the GIF */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-black/20 rounded-lg">
          <Image
            src="/gitmesh.png"
            alt="GitMesh Logo"
            width={800}
            height={100}
            // --- FIX: Increased max-width for a bigger logo ---
            className="h-auto max-w-lg md:max-w-xl"
          />
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <a
              href="/early-access"
              className="group inline-flex items-center gap-3 rounded-full border border-black bg-brand-green px-6 py-3 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-brand-green/90"
            >
              <span className="font-sans text-base font-medium text-black">
                Apply for Early Access
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black bg-white transition-transform duration-300 group-hover:rotate-45">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                  alt="arrow icon"
                  width={12}
                  height={12}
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
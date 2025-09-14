import Image from "next/image";
import Link from "next/link";
import React from "react";

const communities = [
  {
    name: "CNCF",
    href: "http://cncf.io",
    logoUrl: "/users/cncf.png",
  },
  {
    name: "Linux Kernel",
    href: "https://www.kernel.org",
    logoUrl: "/users/kernel.png",
  },
  {
    name: "LFDT",
    href: "https://www.lfdecentralizedtrust.org",
    logoUrl: "/users/lfdt.png",
  },
  {
    name: "Hyperledger Labs",
    href: "https://www.lfdecentralizedtrust.org",
    logoUrl: "/users/hyperledger.png",
  },
  {
    name: "MainFrame",
    href: "https://openmainframeproject.org",
    logoUrl: "/users/mainframe.png",
  },
  {
    name: "LF",
    href: "https://www.linuxfoundation.org",
    logoUrl: "/users/lf.jpg",
  },
];

const ParticipatingCommunities = () => {
  return (
    <section className="bg-primary py-20 sm:py-24">
      <div className="container">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4">
            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              GitMesh Community
            </h2>
            <p className="mt-6 font-body text-lg leading-7 text-white/80">
            Join the GitMesh Community on Discord to collaborate smarter with AI-powered Git tools, contributor matching, and real-time workflows. Build, connect, and scale open-source projects together.
            </p>
            <div className="mt-8">
              <Link
                href="https://discord.gg/FkrWfGtZn3"
                className="group inline-flex items-center gap-3 rounded-full border border-black bg-accent px-5 py-3 text-base font-medium text-accent-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Community
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                    alt="Arrow icon"
                    width={10}
                    height={10}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </div>
          </div>
          <div className="relative flex h-full min-h-[300px] w-full items-center justify-center lg:justify-end">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/images/bulb-illustration-24.svg?"
              alt="Illustration of community members collaborating around a lightbulb"
              width={440}
              height={345}
              className="w-full max-w-md"
            />
          </div>
        </div>
        <div className="mt-16 sm:mt-24">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Trusted by top OSS contributors
            </h2>
          <br></br>
          <div className="overflow-hidden rounded-lg">
            <div className="grid grid-cols-2 gap-px bg-white/5 md:grid-cols-6">
              {communities.map((community) => (
                <a
                  key={community.name}
                  href={community.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-1 flex h-28 items-center justify-center bg-primary/60 p-4 backdrop-blur-sm transition hover:bg-white/10"
                >
                  <img
                    src={community.logoUrl}
                    alt={community.name}
                    className="max-h-16 w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticipatingCommunities;
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const MastodonIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    {...props}
  >
    <path d="M21.327 8.566c0-4.32-1.895-5.962-1.895-5.962-1.295-1.028-3.538-1.25-3.538-1.25s-1.11.02-1.928.02h-.02c-.817 0-1.927-.02-1.927-.02s-2.243.222-3.538 1.25c0 0-1.895 1.642-1.895 5.962s.93 6.94 2.8 8.256c1.872 1.317 3.99 1.49 3.99 1.49s.24.08.24.29v2.17c0 .21-.24.29-.24.29s-4.06-1.02-6.52-4.01c-2.46-2.99-2.73-6.62-2.73-6.62s.04-1.18.59-2.02c.54-.84 1.5-1.55 2.83-2.02S12 5.25 12 5.25s.75.25 1.5.25h.02c.75 0 1.5-.25 1.5-.25s.78.2 1.68.68c1.34.47 2.3 1.18 2.83 2.02.56.84.59 2.02.59 2.02s-.28 3.63-2.73 6.62c-2.46-2.99-6.52 4.01-6.52 4.01s-.24-.08-.24-.29v-2.17c0-.21.24-.29.24-.29s2.118-.173 3.99-1.49c1.87-1.316 2.8-3.936 2.8-8.256z" />
  </svg>
);

const ZulipIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    {...props}
  >
    <path d="M9.17 7.68h3.33v2.85h-3.33V7.68zm-3.33 3.33h3.33v2.85H5.84v-2.85zm6.66 0h3.33v2.85h-3.33v-2.85zM5.84 4.35h10v3.33h-1.67v2.85h1.67v3.33h-1.67v2.85h1.67v3.33h-10V4.35z" />
  </svg>
);

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/gitmesh' },
  { name: 'Twitter', icon: Twitter, href: 'https://x.com/gitmesh_oss' },
  // { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden pt-20 pb-16">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-y-20 gap-x-8">
          
          <div className="flex flex-col items-center lg:items-start gap-12 text-center lg:text-left">
            <a
              href="https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3 bg-accent text-accent-foreground rounded-full border border-black hover:-translate-y-0.5 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span className="font-sans font-medium text-base">Become a contributor</span>
            </a>

            <div className="flex flex-col items-center lg:items-start gap-4">
              <p className="font-sans text-base font-medium">Connect Us on</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">
                {socialLinks.map(({ name, icon: Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-white hover:text-white/80 transition-colors"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>

            <p className="font-sans text-sm text-white/80">
              Copyright © 2025 GitMesh OSS. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-3">
              <div
                className="bg-primary border-2 border-black py-4 px-10 text-center shadow-[8px_8px_0px_black]"
              >
                  <span className="font-display font-bold text-5xl md:text-6xl text-white tracking-wider">GitMesh</span>
              </div>
              <div
                className="bg-accent border-2 border-black py-4 px-12 text-center shadow-[8px_8px_0px_black]"
              >
                  <span className="font-display font-bold text-5xl md:text-6xl text-black tracking-wider">OSS</span>
              </div>
              <div className="mt-2">
                  <span className="font-display font-bold text-5xl md:text-6xl text-accent tracking-wider" style={{textShadow: '2px 2px 0px #000, -2px 2px 0px #000, 2px -2px 0px #000, -2px -2px 0px #000'}}>LF Decentralized Trust</span>
              </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
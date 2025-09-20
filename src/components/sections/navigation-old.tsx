"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const sponsorsLinks: { title: string; href: string }[] = [
  { title: "Our Service", href: "/our-service" },
  { title: "Become a Sponsor", href: "https://ko-fi.com/gitmesh" },
];

const aboutLinks: { title: string; href: string }[] = [
  { title: "Our Team", href: "https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh/graphs/contributors" },
  { title: "Contact Us", href: "mailto:gitmesh.oss@gmail.com" },
];

const cocLinks: { title: string; href: string }[] = [
  { title: "Github Repository", href: "https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh" },
  { title: "Contribution Guidelines", href: "https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh/blob/main/CONTRIBUTING.md" },
];

const navItems = [
  { title: "About", links: aboutLinks },
  { title: "Pricing", links: sponsorsLinks },
  { title: "OSS Contribution", links: cocLinks, width: "w-[250px]" },
];

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile Navigation - Always show on small screens */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-black md:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center text-white">
            <Image
              src="/meshy_face.png"
              alt="GitMesh Logo"
              width={32}
              height={32}
              className="h-8 w-8"
            />
          </Link>

          <button
            onClick={toggleMobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 right-0 top-16 bg-black/95 backdrop-blur-sm">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h3 className="text-sm font-medium text-white">{item.title}</h3>
                  <div className="pl-4 space-y-1">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="block py-1 text-sm text-gray-300 hover:text-[#D7FF7B]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.title}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="border-t border-white/10 pt-4">
                <Link
                  href="/blog"
                  className="block py-2 text-sm font-medium text-white hover:text-[#D7FF7B]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Blog
                </Link>
              </div>

              <div className="pt-2">
                <a
                  href="https://meet.google.com/esq-ihrs-btk"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black bg-accent px-4 py-2 text-sm font-medium text-black"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Weekly Dev Call
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Desktop Navigation - Only show on larger screens */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-black transition-all duration-500 hidden md:block">
        <div className="mx-auto h-[72px] w-full max-w-7xl items-center justify-between px-6 flex">
        <Link href="/" className="flex items-center text-white">
          <Image
            src="/meshy_face.png"
            alt="GitMesh Logo"
            width={41}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  <NavigationMenuTrigger className="nav-link cursor-pointer gap-1 bg-transparent px-3 py-2 text-base font-normal leading-tight text-white transition-colors duration-200 hover:bg-transparent hover:text-[#D7FF7B] focus:bg-transparent focus:text-white">
                    {item.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className={cn("rounded-lg border border-white/10 bg-white/85 shadow-lg backdrop-blur-sm", item.width ?? "w-[200px]")}>
                      <div className="flex flex-col">
                        {item.links.map((link, index) => (
                           <NavigationMenuLink asChild key={link.href}>
                             <a
                               href={link.href}
                               className={cn(
                                "group block no-underline",
                                index === 0 && "rounded-t-lg",
                                index === item.links.length - 1 && "rounded-b-lg"
                               )}
                             >
                               <div className={cn(
                                 "flex w-full items-center justify-between p-4 hover:bg-accent transition-colors duration-150",
                                 index !== item.links.length - 1 && 'border-b border-black/10'
                               )}>
                                 <span className="font-sans text-sm font-medium leading-tight text-gray-800 group-hover:text-primary">
                                   {link.title}
                                 </span>
                               </div>
                              </a>
                           </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-6">
            <Link
            href="/blog"
            className="nav-link py-2 px-3 text-base leading-tight text-white no-underline transition-colors duration-200 hover:text-[#D7FF7B]"
            >
            Blog
            </Link>
          <a
            href="https://meet.google.com/esq-ihrs-btk"
            className="group inline-flex items-center gap-2 rounded-full border border-black bg-accent px-4 py-2 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-md focus:outline-2 focus:outline-offset-2"
          >
            <span className="font-sans text-lg font-medium text-black">
              Weekly Dev Call
            </span>
            <div className="flex h-5 w-5 items-center justify-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                alt="Arrow"
                width={7}
                height={12}
              />
            </div>
          </a>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex h-[72px] items-center justify-between bg-black px-4 lg:hidden">
        <Link href="/" className="flex items-center text-white">
          <Image
            src="/meshy_face.png"
            alt="GitMesh Logo"
            width={41}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <button
          onClick={toggleMobileMenu}
          className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 active:bg-white/30"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <Menu className="h-7 w-7" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 top-[72px] z-50 bg-black/95 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div 
            className="flex h-full flex-col overflow-y-auto px-4 py-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Menu Items */}
            <div className="space-y-6">
              {navItems.map((item) => (
                <div key={item.title} className="space-y-3">
                  <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  <div className="space-y-2 pl-4">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="block py-2 text-base text-gray-300 transition-colors hover:text-[#D7FF7B]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.title}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Blog Link */}
            <div className="mt-6 border-t border-white/10 pt-6">
              <Link
                href="/blog"
                className="block py-2 text-lg font-medium text-white transition-colors hover:text-[#D7FF7B]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
            </div>

            {/* Mobile Weekly Dev Call Button */}
            <div className="mt-6">
              <a
                href="https://meet.google.com/esq-ihrs-btk"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-black bg-accent px-4 py-3 no-underline transition-all duration-300 hover:bg-accent/90"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="font-sans text-base font-medium text-black">
                  Weekly Dev Call
                </span>
                <div className="flex h-5 w-5 items-center justify-center">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                    alt="Arrow"
                    width={7}
                    height={12}
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
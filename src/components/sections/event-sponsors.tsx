import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const EventSponsors = () => {
  return (
    <section id="sponsorship" className="relative bg-primary py-20 overflow-hidden">
      <div className="container mx-auto relative px-4 text-center">
        <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="text-left">
            <h2 className="text-5xl font-bold font-display text-white">Event Sponsors</h2>
            <p className="text-lg text-white/90 font-sans leading-relaxed my-6 max-w-xl">
              PyCon India is completely driven by volunteers. Sponsoring the event helps to sustain and grow the conference as well as the Community. Sponsor help in making the conference affordable, and maintaining the inventory for the conference.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href=""
                className="group no-underline inline-flex items-center gap-2 px-4 py-3 bg-accent hover:bg-accent/90 rounded-full border border-black hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 focus:outline-2 focus:outline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="font-sans text-lg text-black leading-tight">Download Prospectus</span>
                <div className="size-6 relative overflow-hidden">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                    alt="Arrow"
                    layout="fill"
                    objectFit="contain"
                    className="absolute inset-0 w-full h-full transition-transform duration-300 group-hover:translate-x-3/4"
                  />
                </div>
              </Link>
              <Link
                href="https://forms.gle/PsvKNJcjBctJe7VbA"
                className="group no-underline inline-flex items-center gap-2 px-4 py-3 bg-accent hover:bg-accent/90 rounded-full border border-black hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 focus:outline-2 focus:outline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="font-sans text-lg text-black leading-tight">Get in Touch</span>
                <div className="size-6 relative overflow-hidden">
                   <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5c1bf37e-7817-4bdf-9614-a421e642e194-in-pycon-org/assets/svgs/arrow-vector-1.svg?"
                    alt="Arrow"
                    layout="fill"
                    objectFit="contain"
                    className="absolute inset-0 w-full h-full transition-transform duration-300 group-hover:translate-x-3/4"
                  />
                </div>
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative justify-self-end">
            <Image
              src=""
              alt="Mascot on Bicycle"
              width={450}
              height={302}
              className="w-[450px] mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSponsors;
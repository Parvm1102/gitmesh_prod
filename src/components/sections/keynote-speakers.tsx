import Image from 'next/image';

interface Speaker {
  name: string;
  title: string;
  image: string;
  link: string;
}

const speakers: Speaker[] = [
  {
    name: "Co-Founder, GitMesh",
    title: "Github: Parvm1102",
    link: "https://github.com/Parvm1102",
    image: "/parv.png",
  },
  {
    name: "Founder, GitMesh",
    title: "Github: RAWx18",
    link: "https://github.com/RAWx18",
    image: "/ryan.png",
  },
  {
    name: "Co-Founder, GitMesh",
    title: "Github: Ronit-Raj9",
    link: "https://github.com/Ronit-Raj9",
    image: "/ronit.png",
  },
];

const SpeakerCard = ({ speaker }: { speaker: Speaker }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative z-10 -mb-20">
        <Image
          src={speaker.image}
          alt={`Profile photo of ${speaker.name}`}
          width={192}
          height={192}
          className="w-60 h-60 object-contain"
          unoptimized
        />
      </div>
      <div className="bg-primary rounded-lg pt-24 pb-6 px-4 w-full max-w-[260px] text-center shadow-lg">
        <h3 className="speaker-name">
          {speaker.name}
        </h3>
        <a href={speaker.link} target="_blank" rel="noopener noreferrer">
          <p className="speaker-title mt-2 leading-snug max-w-xs mx-auto">
            {speaker.title}
          </p>
        </a>
      </div>
    </div>
  );
};

const KeynoteSpeakers = () => {
  return (
    <section id="keynote-speakers" className="bg-secondary py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-5xl font-bold text-secondary-foreground mb-16">
          GitMesh Maintainers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-24 justify-items-center">
          {speakers.map((speaker, index) => (
            <SpeakerCard key={index} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeynoteSpeakers;
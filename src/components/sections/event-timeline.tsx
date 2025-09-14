import React from 'react';

interface TimelineCardProps {
  bgColor: string;
  alignmentClasses: string;
  title: string;
  description?: string;
  titleSizeClass: string;
}

const TimelineCard = ({ bgColor, alignmentClasses, title, description, titleSizeClass }: TimelineCardProps) => {
  return (
    <div className={`border-2 border-black w-full max-w-sm p-4 flex flex-col gap-1 rounded-lg ${bgColor} ${alignmentClasses}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="size-3 rounded-full border border-black bg-[#ff605c]"></span>
        <span className="size-3 rounded-full border border-black bg-[#ffbd44]"></span>
        <span className="size-3 rounded-full border border-black bg-[#00ca4e]"></span>
      </div>
      <p className={`text-black font-semibold font-sans ${titleSizeClass}`}>
        {title}
      </p>
      {description && (
        <p className="text-black text-base font-normal font-sans leading-normal">
          {description}
        </p>
      )}
    </div>
  );
};

const timelineData = [
  {
    bgColor: "bg-[#e4ffff]",
    alignmentClasses: "ml-auto lg:mr-16",
    title: "Contextual Code Guidance",
    description: "Code help, right away.",
    titleSizeClass: "text-lg leading-loose",
  },
  {
    bgColor: "bg-[#ffe4e4]",
    alignmentClasses: "mr-auto lg:mr-16",
    title: "Conversational AI Onboarding",
    description: "Ask questions, get answers.",
    titleSizeClass: "text-lg leading-relaxed",
  },
  {
    bgColor: "bg-[#e4e4ff]",
    alignmentClasses: "ml-auto",
    title: "Automated Task Delegation",
    description: "AI assigns skill-based jobs.",
    titleSizeClass: "text-lg leading-relaxed",
  },
  {
    bgColor: "bg-[#f3e4ff]",
    alignmentClasses: "mr-auto lg:mr-8",
    title: "Maintainer Burnout Relief",
    description: "Admins save big effort.",
    titleSizeClass: "text-lg leading-relaxed",
  },
];

const EventTimeline = () => {
  return (
    <div className="w-full lg:w-1/2 flex flex-col gap-4 items-end relative min-h-[300px]">
      {timelineData.map((item, index) => (
        <TimelineCard
          key={index}
          bgColor={item.bgColor}
          alignmentClasses={item.alignmentClasses}
          title={item.title}
          description={item.description}
          titleSizeClass={item.titleSizeClass}
        />
      ))}
    </div>
  );
};

export default EventTimeline;
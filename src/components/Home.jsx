import { useState } from "react";
import Three from "./three";
import AnimalContents from '../data/animals/contents.json'
import DefaultContent from '../data/defaultContent.json'
import useIsMobile from "../hooks/useIsMobile";

export default function Home() {
  const [key, setKey] = useState(null);
  const isMobile = useIsMobile("768");

  const content = key
  ? AnimalContents.find((animal) => animal.name === key) ?? DefaultContent
  : DefaultContent;

  const backgroundImage = isMobile
    ? content.mobileImage ?? content.backgroundImage
    : content.backgroundImage;


  return (
    <main>
      <section
        className="relative min-h-screen w-full overflow-hidden bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `url(${backgroundImage})`
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-wild-black/90 via-wild-black/65 to-wild-black/10" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 pt-24">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-wild-orange" />
            <span className="text-wild-orange text-xs tracking-[0.3em] font-semibold uppercase">
              The Wild Collection
            </span>
          </div>

          {/* Heading */}
          <div className="max-w-3xl space-y-4">
            <h1 className="text-wild-ivory text-5xl md:text-7xl lg:text-8xl font-serif uppercase leading-[0.95]">
              {content.title}
            </h1>

            <p className="text-wild-orange text-xl md:text-2xl font-serif italic">
              {content.quote}
            </p>

            <p className="text-wild-ivory/75 text-base md:text-lg leading-relaxed max-w-2xl pt-3">
              {content.message}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-10">
            <p className="text-wild-sand text-xs tracking-[0.25em] uppercase mb-5">
              What you will discover
            </p>

            <div className="flex flex-wrap gap-3">
              {content.skills.map(skill => (
                <span
                  key={skill}
                  className="px-5 rounded-full border border-wild-sand/30
                  bg-wild-black/20 backdrop-blur-sm text-wild-ivory
                  text-sm tracking-wide hover:border-wild-orange
                  hover:text-wild-orange transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Explore hint */}
          <div className="mt-6 flex items-center gap-3 text-wild-sand">
            <span className="text-xs tracking-[0.25em] uppercase">
              Scroll to explore the wild
            </span>
            <span className="hidden lg:inline text-wild-orange text-xl">➔</span>
            <span className="lg:hidden text-wild-orange text-xl">↓</span>
          </div>
          <Three
            selectedKey={key}
            changeKeyHandler={setKey}
          />
        </div>
      </section>
    </main>
  )
}

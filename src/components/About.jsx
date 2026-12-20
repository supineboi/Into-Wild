
export default function About() {
  return (
    <section className="min-h-screen bg-wild-black text-wild-ivory px-8 md:px-20 py-24 flex items-center">
      <div className="max-w-6xl mx-auto">
        <p className="text-wild-orange uppercase tracking-[0.3em] text-sm mb-6">
          About WILD.
        </p>

        <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-10">
          A world beyond <br />
          <span className="text-wild-orange">human boundaries.</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-12">
          <p className="text-xl leading-relaxed text-wild-sand">
            WILD. is an interactive wildlife experience that brings you
            closer to the extraordinary creatures sharing our planet.
          </p>

          <p className="text-lg leading-relaxed text-wild-sand">
            Through immersive visuals and meaningful stories, we explore
            the beauty, strength, and uniqueness of wildlife — reminding
            us that every species deserves a place in the natural world.
          </p>
        </div>
      </div>
    </section>
  );
}

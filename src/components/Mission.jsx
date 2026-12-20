export default function Mission() {
  return (
    <section className="min-h-screen bg-wild-black text-wild-black px-8 md:px-20 py-24 flex items-center">
      <div className="max-w-6xl mx-auto">
        <p className="text-wild-orange uppercase tracking-[0.3em] text-sm mb-6">
          Our Mission
        </p>

        <h2 className="text-5xl md:text-7xl font-semibold leading-tight mb-12 text-wild-ivory">
          Protect what makes <br />
          our planet <span className="text-wild-orange">alive.</span>
        </h2>

        <div className="max-w-3xl">
          <p className="text-xl leading-relaxed text-wild-sand mb-8">
            We believe understanding wildlife is the first step towards
            protecting it. Our mission is to create awareness about
            animals, their habitats, and the challenges they face.
          </p>

          <p className="text-lg leading-relaxed text-wild-sand">
            By bringing their stories closer to people, we hope to inspire
            curiosity, compassion, and responsibility towards every living
            creature.
          </p>
        </div>

        <div className="mt-16 border-t border-wild-sand pt-8">
          <p className="text-2xl md:text-3xl font-medium text-wild-ivory">
            Every species matters. Every habitat matters.
          </p>
        </div>
      </div>
    </section>
  );
}

interface PersonaCard {
  image: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  quote: string;
  bullets: string[];
}

const personas: PersonaCard[] = [
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/b4e2f46f-d484-4cf2-9c2c-a454cf3d59ca.png",
    imageAlt: "Professional Stylists using Gensmo Studio for client proposals",
    title: "Professional Stylists",
    subtitle: "Personal, Commercial, Editorial",
    quote:
      "For working stylists, Gensmo Studio is an efficiency and conversion tool.",
    bullets: [
      "Cuts proposal and revision time.",
      "Shows realistic looks before purchase or fitting.",
      "Speeds approvals and boosts client confidence.",
      "Scales your styling business without more manual work.",
    ],
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/71795bc4-818e-4e7f-86bf-bdce9cc6daf0.png",
    imageAlt:
      "Fashion Designers and Creative Teams visualizing concepts with Gensmo Studio",
    title: "Fashion Designers & Creative Teams",
    quote:
      "Designers often need to communicate ideas long before production, samples, or shoots are ready.",
    bullets: [
      "Instantly visualize concepts and collections",
      "Share clear direction with internal teams, buyers, or partners",
      "Eliminate dependency on early-stage ideation photoshoots",
      "Turn abstract concepts into concrete visuals at the speed of thought",
    ],
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/2f5db09e-e62d-40d7-8036-3455991edd52.png",
    imageAlt:
      "Boutiques, E-commerce and Brands scaling content with Gensmo Studio",
    title: "Boutiques, E-commerce & Brands",
    quote:
      "For teams focused on performance and consistency rather than one-off art direction.",
    bullets: [
      "Scale marketing visuals at a fraction of the cost.",
      "Consistent content for IG, PDPs, and campaigns.",
      "Less dependence on creators, shoots, and production cycles.",
      "More agile merchandising, faster go-to-market.",
    ],
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/ff399e3c-398e-4568-a6e2-3e596bde13b6.png",
    imageAlt:
      "Fashion Influencers creating outfit content with Gensmo Studio",
    title: "Fashion Influencers",
    subtitle: "Outfit Content Creators",
    quote: "Supports creators in brainstorming, ideation, and publishing.",
    bullets: [
      "Acts as a brainstorming and outfit ideation tool",
      "Helps explore combinations and themes before committing to real-world shoots",
      "Provides virtual models to bring outfit ideas to life",
      "Enables direct publishing of elevated, realistic fashion visuals",
    ],
  },
];

function Card({ persona }: { persona: PersonaCard }) {
  return (
    <div
      className="scroll-reveal bg-white border border-white/20 rounded-2xl overflow-hidden p-px hover:shadow-lg cursor-pointer"
      style={{
        boxShadow:
          "0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Card image */}
      <div className="w-full h-[312px] overflow-hidden rounded-t-2xl">
        <img
          src={persona.image}
          alt={persona.imageAlt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card content */}
      <div className="px-10 py-10">
        <h3
          className="font-playfair font-bold text-[30px] text-dark leading-tight"
          style={{ letterSpacing: "-0.3px" }}
        >
          {persona.title}
        </h3>

        {persona.subtitle && (
          <p
            className="mt-2 font-dm-sans font-medium text-[14px] text-text-muted uppercase"
            style={{ letterSpacing: "0.7px" }}
          >
            {persona.subtitle}
          </p>
        )}

        {/* Quote */}
        <blockquote className="mt-6 border-l-2 border-border pl-[18px]">
          <p className="font-dm-sans font-light italic text-[16px] text-text-medium leading-relaxed">
            {persona.quote}
          </p>
        </blockquote>

        {/* Bullet list */}
        <ul className="mt-6 flex flex-col gap-4">
          {persona.bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-3">
              <span
                className="mt-[7px] w-1.5 h-1.5 rounded-full bg-black shrink-0"
                aria-hidden="true"
              />
              <span className="font-dm-sans text-[16px] text-text leading-normal">
                {bullet}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function WhoItsFor() {
  return (
    <section className="relative bg-bg-light py-20 lg:py-32 px-6 overflow-hidden">
      {/* Decorative blur circles */}
      <div
        className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full opacity-60 -translate-x-1/2 -translate-y-1/2"
        style={{ filter: "blur(64px)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full opacity-60 translate-x-1/2 translate-y-1/2"
        style={{ filter: "blur(64px)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20 scroll-reveal">
          <p
            className="font-montserrat font-medium text-[12px] text-text-light uppercase"
            style={{ letterSpacing: "1.2px" }}
          >
            WHO IT'S FOR
          </p>

          <h2
            className="mt-4 font-playfair font-bold text-[36px] md:text-[60px] text-dark"
            style={{ letterSpacing: "-0.6px" }}
          >
            Built for your workflow
          </h2>

          <p className="mt-6 font-dm-sans font-light text-[18px] md:text-[24px] text-text-medium max-w-[712px] mx-auto leading-relaxed">
            Whether you're focused on growth, commerce, or collaboration — we've
            got you covered.
          </p>
        </div>

        {/* Persona cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {personas.map((persona) => (
            <Card key={persona.title} persona={persona} />
          ))}
        </div>
      </div>
    </section>
  );
}

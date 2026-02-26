interface Feature {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  imagePosition: "left" | "right";
}

const features: Feature[] = [
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/449be73b-5acd-4fae-8700-3efd080b5779.png",
    imageAlt: "Style by Conversation — AI-powered outfit styling through natural language",
    title: "Style by Conversation",
    description:
      "Describe what you want in plain English. Get styled outfits and shoppable collages instantly.",
    imagePosition: "left",
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/b0111f90-6f48-4d16-a6f6-fe20ca1924e1.png",
    imageAlt: "Create Like a Stylist — drag and drop collage builder with auto cut-out",
    title: "Create Like a Stylist",
    description:
      "Drag, drop, auto cut-out, and refine. Build clean, professional collages in minutes.",
    imagePosition: "right",
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/618c25ed-a642-4655-88e5-0c7af86fe466.png",
    imageAlt: "Turn Looks into Content — generate try-ons, visuals, and videos",
    title: "Turn Looks into Content",
    description:
      "Transform any look into try-ons, styled visuals, and short-form videos with one click.",
    imagePosition: "left",
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/57c8a3f0-48f3-4018-8d94-5895a067f313.png",
    imageAlt: "Search Without Limits — text and image search across 100M+ products",
    title: "Search Without Limits",
    description:
      "Find products using text or images across 100M+ items, from luxury to everyday.",
    imagePosition: "right",
  },
  {
    image: "https://gimg.iminsp.com/shared_images/20260225/7f56e69b-db33-4c84-bc3f-4995e1c230a5.png",
    imageAlt: "Keep Everything Organized — unified workspace for products, links, and looks",
    title: "Keep Everything Organized",
    description:
      "Save products, links, avatars, and looks in one workspace built for styling.",
    imagePosition: "left",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.333 8h9.334M8.667 4l4 4-4 4"
        stroke="#101828"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className={`scroll-reveal grid gap-8 lg:gap-20 items-center ${
      feature.imagePosition === "left"
        ? "lg:grid-cols-[1.4fr_1fr]"
        : "lg:grid-cols-[1fr_1.4fr]"
    }`}>
      {feature.imagePosition === "left" ? (
        <>
          <div className="rounded-xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:scale-[1.02]">
            <img src={feature.image} alt={feature.imageAlt} className="w-full h-auto object-cover" />
          </div>
          <div>
            <h3
              className="font-playfair font-normal text-[28px] lg:text-[36px] text-dark"
              style={{ letterSpacing: "-0.36px", lineHeight: "45px" }}
            >
              {feature.title}
            </h3>
            <p
              className="text-text-medium text-lg lg:text-xl leading-relaxed font-light mb-10 max-w-lg"
              style={{ lineHeight: "32.5px" }}
            >
              {feature.description}
            </p>
            <a
              href="https://starquest.feishu.cn/share/base/form/shrcn5Pqw5k3YiDpoxVM57hcYsb"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-dm-sans font-medium text-[16px] text-dark border-b border-dark pb-0.5 transition-all duration-200 hover:gap-3"
              style={{ letterSpacing: "0.4px" }}
            >
              Get Early Access <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
            </a>
          </div>
        </>
      ) : (
        <>
          <div className="order-2 lg:order-1">
            <h3
              className="font-playfair font-normal text-[28px] lg:text-[36px] text-dark"
              style={{ letterSpacing: "-0.36px", lineHeight: "45px" }}
            >
              {feature.title}
            </h3>
            <p
              className="text-text-medium text-lg lg:text-xl leading-relaxed font-light mb-10 max-w-lg"
              style={{ lineHeight: "32.5px" }}
            >
              {feature.description}
            </p>
            <a
              href="https://starquest.feishu.cn/share/base/form/shrcn5Pqw5k3YiDpoxVM57hcYsb"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-dm-sans font-medium text-[16px] text-dark border-b border-dark pb-0.5 transition-all duration-200 hover:gap-3"
              style={{ letterSpacing: "0.4px" }}
            >
              Get Early Access <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
            </a>
          </div>
          <div className="order-1 lg:order-2 rounded-xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:scale-[1.02]">
            <img src={feature.image} alt={feature.imageAlt} className="w-full h-auto object-cover" />
          </div>
        </>
      )}
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 lg:py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16 lg:mb-32 max-w-4xl mx-auto scroll-reveal">
          <h2
            className="font-playfair font-bold text-[32px] lg:text-[48px] text-dark"
            style={{ letterSpacing: "-0.48px", lineHeight: "60px" }}
          >
            Everything you need to create shoppable fashion content
          </h2>
        </div>
        <div className="space-y-24 lg:space-y-40">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

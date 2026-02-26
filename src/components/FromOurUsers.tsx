import { useState, useCallback, useEffect } from 'react';

const galleryImages = [
  'https://gimg.iminsp.com/shared_images/20260225/2fdefb75-f77c-482c-aa0b-b0a23811eb49.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/1773fdab-900d-4641-b0c4-1897b65f4f0f.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/bffa549d-6ce5-42f6-8ea4-b90130a4d2ab.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/ba46a55d-0193-4a68-a72b-08963f9cf49e.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/97c3b4f6-a39c-4f1d-bfff-f9cfcbbc800b.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/f07c4083-e8d6-4961-9080-f3961bbfe014.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/749a278b-f104-4cd9-a61c-809607c2133f.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/b2b029bf-a231-4b6b-8221-a5aea3c420e1.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/b39aaf94-cd15-416f-b86e-8f3e23d9589d.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/f78057f4-685e-426d-b6c9-c6649a476e4c.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/998d2afe-14d8-4457-9c40-12db02441f12.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/1d06643a-b551-4646-a7f0-9c96cf57429a.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/462cc928-9e1e-4cf4-b74a-650f3b3f2298.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/070c2013-d1cb-4402-aa07-5e47de2336c1.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/13d30a27-0490-4be9-9d83-43dd2c453fd3.jpg',
  'https://gimg.iminsp.com/shared_images/20260225/af283e4d-849d-40d9-96e7-f52ca7f92bdd.jpg',
];

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const testimonialsRow1: Testimonial[] = [
  { name: "Sarah Jenkins", role: "Fashion Influencer", quote: "Gensmo has completely transformed how I pitch to brands.", avatar: "https://gimg.iminsp.com/shared_images/20260225/f8f0043b-54a5-4590-835b-7e94b9e83e02.png" },
  { name: "Marcus Chen", role: "Personal Stylist", quote: "Visualize outfits before I even order the clothes.", avatar: "https://gimg.iminsp.com/shared_images/20260225/02c2e116-3f2b-4199-94fe-f03dd0b8b11e.png" },
  { name: "Elara Vane", role: "Digital Creator", quote: "It's like having a studio in my pocket. Incredible.", avatar: "https://gimg.iminsp.com/shared_images/20260225/c4982ddb-7976-4d69-ae0f-efcdb3262d01.png" },
  { name: "Priya Patel", role: "Wardrobe Stylist", quote: "The styling tools are incredible — full looks in minutes.", avatar: "https://gimg.iminsp.com/shared_images/20260225/1e7eca79-540d-4658-a664-29c3228539e5.png" },
  { name: "James Wilson", role: "Lifestyle Blogger", quote: "My engagement has doubled since I started using this.", avatar: "https://gimg.iminsp.com/shared_images/20260225/f7906ee2-ad1d-45f3-80b8-03a706ccb016.png" },
  { name: "Nina Kim", role: "Fashion Curator", quote: "Finding dupes for sold-out items used to take forever.", avatar: "https://gimg.iminsp.com/shared_images/20260225/3aca33d6-bef3-46ed-a412-30b8b6bbeb89.png" },
  { name: "Marco Rossi", role: "Celebrity Stylist", quote: "A game-changer for approvals with my clients.", avatar: "https://gimg.iminsp.com/shared_images/20260225/7caab4f7-827f-44df-9a1d-a33b0776130c.png" },
];

const testimonialsRow2: Testimonial[] = [
  { name: "Zoe Clarke", role: "Content Creator", quote: "I can keep my content fresh and my followers shopping.", avatar: "https://gimg.iminsp.com/shared_images/20260225/370243a8-163f-421d-80e2-dc6f9d2bf392.png" },
  { name: "Elena Rodriguez", role: "Fashion Editor", quote: "The collage tool is a lifesaver for my weekly newsletter.", avatar: "https://gimg.iminsp.com/shared_images/20260225/bf7007ba-3d34-4cf6-b767-4ff93d385b27.png" },
  { name: "David Park", role: "Creative Director", quote: "Cleanest interface I've used. Finally a tool that fits.", avatar: "https://gimg.iminsp.com/shared_images/20260225/d553c487-aa75-4901-895b-a70d9fa67dab.png" },
  { name: "Sophie Miller", role: "Affiliate Marketer", quote: "My audience loves the shoppable links. Conversions soared.", avatar: "https://gimg.iminsp.com/shared_images/20260225/de4d8e50-bbeb-4d34-ae51-d0a71026ecdb.png" },
  { name: "Leo Thompson", role: "Fashion Designer", quote: "Concepting collections has never been faster.", avatar: "https://gimg.iminsp.com/shared_images/20260225/9786a493-921e-4b1a-a6b0-e63d75131d98.png" },
  { name: "Maya Johnson", role: "Beauty Creator", quote: "Perfect for moodboarding makeup looks with outfits.", avatar: "https://gimg.iminsp.com/shared_images/20260225/fa4ba464-e657-4b09-9fd2-1ada1d9a180e.png" },
  { name: "Oliver Wright", role: "Editorial Stylist", quote: "Streamlines our entire editorial workflow.", avatar: "https://gimg.iminsp.com/shared_images/20260225/a0904543-590f-419a-8868-169b21dd4a42.png" },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex items-start gap-3 w-[400px] shrink-0 mx-4 opacity-90 hover:opacity-100 transition-opacity">
      {/* Avatar */}
      <div className="shrink-0 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md bg-gray-200">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-full h-full object-cover object-center"
          style={{ minWidth: '100%', minHeight: '100%' }}
        />
      </div>
      {/* Bubble */}
      <div className="bg-gray-50 border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm text-left flex-1">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="font-dm-sans font-bold text-[14px] text-[#101828]">{testimonial.name}</span>
          <span className="font-dm-sans font-medium text-[10px] uppercase tracking-[0.5px] text-[#99a1af]">{testimonial.role}</span>
        </div>
        <p className="font-dm-sans font-light text-[13px] leading-[20px] text-[#4a5565]">
          "{testimonial.quote}"
        </p>
      </div>
    </div>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 18l-6-6 6-6"
        stroke="#101828"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 18l6-6-6-6"
        stroke="#101828"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FromOurUsers() {
  const extendedImages = [...galleryImages, ...galleryImages, ...galleryImages];
  const [currentSlide, setCurrentSlide] = useState(galleryImages.length); // start at middle
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide(prev => prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Reset position when reaching the end of the second set
  useEffect(() => {
    if (currentSlide >= galleryImages.length * 2) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(galleryImages.length);
      }, 700); // wait for transition to complete
      return () => clearTimeout(timer);
    }
    if (currentSlide <= 0) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(galleryImages.length);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentSlide(prev => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentSlide(prev => prev - 1);
  }, []);

  return (
    <section className="bg-white py-20 md:py-32">
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2
          className="font-playfair font-bold text-[36px] md:text-[60px] text-dark"
          style={{ letterSpacing: "-0.48px" }}
        >
          From Our Users
        </h2>
        <p className="mt-4 font-dm-sans font-light text-[20px] text-text-medium">
          See what the community is building with Gensmo Studio
        </p>
      </div>

      {/* Gallery Carousel */}
      <div className="relative mt-12 overflow-hidden h-[360px] md:h-[460px]">
        <div
          className={`flex items-center h-full ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
          style={{
            transform: `translateX(calc(50% - ${currentSlide * 320}px - 150px))`,
          }}
        >
          {extendedImages.map((src, idx) => {
            const isCenter = idx === currentSlide;
            return (
              <div
                key={idx}
                className={`w-[300px] h-[400px] shrink-0 mx-3 rounded-xl overflow-hidden border-2 border-white/50 shadow-lg transition-all duration-700 ${
                  isCenter ? 'scale-105 z-10' : 'scale-95 opacity-80'
                }`}
              >
                <img src={src} alt={`User creation ${(idx % galleryImages.length) + 1}`} className="w-full h-full object-cover" />
              </div>
            );
          })}
        </div>

        {/* Nav buttons */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 border border-gray-200 rounded-full shadow-lg flex items-center justify-center z-10 hover:bg-white transition-colors">
          <ChevronLeftIcon />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 border border-gray-200 rounded-full shadow-lg flex items-center justify-center z-10 hover:bg-white transition-colors">
          <ChevronRightIcon />
        </button>

        {/* Fade overlays */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-white to-transparent pointer-events-none z-[5]" />
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-white to-transparent pointer-events-none z-[5]" />
      </div>

      {/* Testimonial section */}
      <div className="mt-12 relative py-8">
        {/* Fade overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Row 1 */}
        <div className="mb-6 overflow-visible">
          <div className="flex w-max animate-marquee pause-animation py-2">
            {[...testimonialsRow1, ...testimonialsRow1].map((t, i) => (
              <TestimonialCard key={`r1-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="overflow-visible">
          <div className="flex w-max animate-marquee-reverse pause-animation py-2">
            {[...testimonialsRow2, ...testimonialsRow2].map((t, i) => (
              <TestimonialCard key={`r2-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

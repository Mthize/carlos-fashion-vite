import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Facebook,
  Flower2,
  Instagram,
  Menu,
  PinIcon,
  Sparkles,
  Twitter,
  X,
} from "lucide-react";
import heroPortrait from "../assets/images/lady-1.png";
import footerPortrait from "../assets/images/lady-2.png";

type NavLink = {
  label: string;
  href: string;
};

type GalleryImage = {
  src: string;
  alt: string;
  tall?: boolean;
};

type Testimonial = {
  quote: string;
  author: string;
  tone?: "white" | "pink";
};

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Creations", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
];

const aboutGallery: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    alt: "Model in a warm-toned editorial outfit",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    alt: "Model in soft beige tailoring",
  },
  {
    src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    alt: "Model in runway-inspired dark look",
  },
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    alt: "Model posing in sculptural fashion styling",
    tall: true,
  },
];

const creations: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    alt: "Editorial fashion look with neutral tones",
  },
  {
    src: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    alt: "Model bending in editorial pose",
  },
  {
    src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    alt: "Fashion portrait in warm set design",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    alt: "Model in dark sculpted dress",
  },
  {
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    alt: "Model seated in high fashion portrait",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "A brilliant fusion of elegance and visual storytelling. Every silhouette felt unforgettable.",
    author: "Emily Thompson",
  },
  {
    quote:
      "Carlos brought a couture eye and rare precision to every campaign frame we produced.",
    author: "Michael Rodriguez",
  },
  {
    quote:
      "Editorial, refined, and wildly distinctive. Our brand launch felt instantly elevated.",
    author: "James Carter",
    tone: "pink",
  },
];

const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "Pinterest", href: "#", icon: PinIcon },
];

const orbitImage =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80";

const shellClass = "mx-auto w-full max-w-[1520px]";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StampBadge({ className = "" }: { className?: string }) {
  return (
    <div className={cx("stamp-badge", className)} aria-hidden="true">
      <span>Luxury</span>
      <span>Edit</span>
      <span>Portfolio</span>
    </div>
  );
}

function SectionIntro({
  label,
  copy,
  light = false,
}: {
  label: string;
  copy: string;
  light?: boolean;
}) {
  return (
    <div className={cx(shellClass, "grid gap-6 lg:grid-cols-[1fr_minmax(0,1.1fr)]")}>
      <p
        className={cx(
          "text-[0.8rem] font-extrabold uppercase tracking-[0.14em]",
          light ? "text-white" : "text-[#111111]",
        )}
      >
        {label}
      </p>
      <p className="max-w-[34rem] justify-self-end text-[0.95rem] leading-7 text-[#111111]/70">
        {copy}
      </p>
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isMenuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncMenu = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    syncMenu(mediaQuery);
    mediaQuery.addEventListener("change", syncMenu);
    return () => mediaQuery.removeEventListener("change", syncMenu);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollCarousel = (direction: 1 | -1) => {
    carouselRef.current?.scrollBy({
      left: direction * 360,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <header className="fixed inset-x-0 top-2 z-50 mx-auto grid w-[calc(100%-0.75rem)] max-w-[1520px] grid-cols-[auto_auto_auto] items-center gap-3 px-4 py-3 transition md:top-4 md:w-[calc(100%-2rem)] md:grid-cols-[auto_1fr_auto]">
        <a
          href="#hero"
          className="inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] md:text-[0.8rem]"
        >
          <Flower2 className="h-4 w-4 text-[#d9a5a5]" aria-hidden="true" />
          <span>Carlos Fashion</span>
        </a>

        <button
          type="button"
          className="justify-self-center rounded-full border border-white/18 p-2.5 text-white transition hover:-translate-y-0.5 hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efdddd] md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav
          id="site-nav"
          className={cx(
            "fixed inset-0 z-40 flex min-h-dvh flex-col items-center justify-center gap-6 bg-[#111111]/98 px-6 pt-24 text-center transition duration-300 md:static md:min-h-0 md:flex-row md:justify-center md:bg-transparent md:px-0 md:pt-0",
            isMenuOpen
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0 md:pointer-events-auto md:translate-x-0 md:opacity-100",
          )}
        >
          <ul className="flex list-none flex-col gap-6 p-0 text-[0.98rem] uppercase tracking-[0.16em] md:flex-row md:gap-7 md:text-[0.72rem]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="group relative opacity-90 transition hover:opacity-100 focus-visible:outline-none"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#d9a5a5] transition group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#footer"
          className="relative z-50 justify-self-end rounded-full bg-[#efdddd] px-3 py-2 text-[0.58rem] font-extrabold uppercase tracking-[0.12em] text-[#111111] shadow-[0_10px_24px_rgba(217,165,165,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_28px_rgba(217,165,165,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efdddd] md:px-4 md:text-[0.72rem]"
        >
          Let&apos;s Talk
        </a>
      </header>

      <main>
        <section
          id="hero"
          data-reveal
          className="section-grid reveal-section relative overflow-hidden px-3 pb-6 pt-24 sm:px-6 md:pt-28 lg:px-10 lg:pb-8"
        >
          <div className="hero-glow absolute inset-x-0 top-0 h-80" aria-hidden="true" />
          <div
            className="pointer-events-none absolute left-1/2 top-[46%] z-0 w-full -translate-x-1/2 -translate-y-1/2 px-3 text-center sm:px-6"
            aria-hidden="true"
          >
            <div className="title-font relative mx-auto w-full max-w-[1520px] uppercase leading-[0.86] tracking-[0.02em]">
              <span className="absolute left-[4%] top-[-1.02em] text-[clamp(0.9rem,5vw,3.5rem)] lg:left-[16%]">
                Fashion
              </span>
              <span
                className="glitch inline-block text-[clamp(4.7rem,25vw,21rem)]"
                data-text="Designer"
              >
                Designer
              </span>
            </div>
          </div>
          <div
            className="absolute z-[70]"
            style={{
              top: "46%",
              right: "11vw",
              left: "auto",
              bottom: "auto",
              transform: "translateY(-50%)",
            }}
          >
            <StampBadge />
          </div>

          <div className="pointer-events-none absolute inset-0 z-[60] overflow-hidden">
            <img
              src={heroPortrait}
              alt="Fashion model portrait with head wrap styling"
              className="absolute bottom-0 left-1/2 h-auto w-[700px] max-w-none -translate-x-1/2 scale-x-[1.55] scale-y-[1.72] object-contain sm:w-[760px] md:w-[840px] lg:w-[920px]"
              style={{
                transformOrigin: "bottom center",
              }}
            />
          </div>

          <div
            className={cx(
              shellClass,
              "relative z-10 grid items-end gap-6 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.95fr)] lg:gap-0",
            )}
          >
            <div
              className="pointer-events-none absolute bottom-[22%] left-[-3%] right-[-3%] top-[-8%] hidden lg:block"
              aria-hidden="true"
            >
              <span className="absolute inset-y-0 left-0 w-px bg-white/8" />
              <span className="absolute inset-y-0 right-0 w-px bg-white/8" />
            </div>
            <p className="absolute right-2 top-8 z-20 max-w-[11rem] text-right text-[0.72rem] leading-6 text-white/68 sm:right-4 sm:top-10 lg:left-[-3%] lg:right-auto lg:top-[18%] lg:text-left xl:top-[17%]">
              Mindfully tailored looks and identity-led stories.
            </p>
            <div className="relative flex flex-col pt-2 lg:min-h-[calc(100vh-8rem)] lg:justify-end lg:pb-8">
              <div className="lg:absolute lg:bottom-[14vh] lg:left-[-6%] lg:z-[60]">
                <p className="max-w-max text-[0.74rem] font-extrabold uppercase tracking-[0.14em] text-white md:text-[0.8rem]">
                  Paris. Milan. New York.
                </p>
                <p className="mt-56 max-w-[26rem] text-[0.92rem] leading-7 text-white/68 sm:mt-64 md:text-[0.95rem] lg:mt-4 lg:max-w-[20rem]">
                  Where bold ideas meet creativity and beauty.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4 uppercase sm:mt-10 md:text-[1.12rem] lg:mt-14">
                <div className="flex h-14 w-14 items-center justify-center rounded-full ring-1 ring-inset ring-[#d9a5a5]/20">
                  <Crosshair className="h-10 w-10 text-[#d9a5a5]" strokeWidth={1.5} />
                </div>
                <div className="title-font text-[0.8rem] leading-[0.85] tracking-[0.04em] sm:text-[0.92rem] md:text-[1.12rem]">
                  <p>Styled</p>
                  <p>to perfection</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section
          id="about"
          data-reveal
          className="reveal-section bg-[#f2f2f2] px-3 py-12 text-[#111111] sm:px-6 md:py-20 lg:px-10"
        >
          <SectionIntro
            label="About Me"
            copy="Drawing on more than 12 years of editorial styling and craftsmanship, I create silhouettes defined by bold beauty, sculptural layering, and precise emotional detail."
          />

          <div className={cx(shellClass, "mt-9 grid gap-8")}>
            <h2 className="title-font mx-auto max-w-[12ch] text-left text-[clamp(2.35rem,12vw,6.2rem)] uppercase leading-[0.93] sm:text-center">
              The gifted hands that shape fashion
            </h2>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {aboutGallery.map((image) => (
                <figure
                  key={image.src}
                  className={cx(
                    "portrait-card overflow-hidden rounded-[0.95rem] bg-[linear-gradient(145deg,#e6d4bd,#d3b08a)] shadow-[0_20px_60px_rgba(17,17,17,0.12)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(17,17,17,0.18)]",
                    image.tall
                      ? "h-[clamp(17rem,24vw,27rem)]"
                      : "h-[clamp(15rem,20vw,22rem)]",
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          data-reveal
          className="section-grid reveal-section px-3 py-12 sm:px-6 md:py-20 lg:px-10"
        >
          <div className={cx(shellClass, "grid gap-8")}>
            <div className="grid gap-8">
              <p className="text-[0.8rem] font-extrabold uppercase tracking-[0.14em] text-white">
                Fashion skills &amp; expertise
              </p>
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-[#d9a5a5]/70 to-[#d9a5a5]/10" />
                <div className="flex items-center gap-3 text-[#d9a5a5]">
                  {[0, 1, 2].map((item) => (
                    <Flower2
                      key={item}
                      className={item === 0 ? "h-12 w-12" : "h-7 w-7"}
                      strokeWidth={1.5}
                    />
                  ))}
                  {[0, 1, 2].map((item) => (
                    <Flower2
                      key={`dim-${item}`}
                      className="h-7 w-7 opacity-35"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-[#d9a5a5]/70 to-[#d9a5a5]/10" />
              </div>
            </div>

            <div className="grid gap-4 border-t border-white/8 pt-10 md:grid-cols-[auto_1fr] md:items-center md:gap-8">
              <div className="title-font text-[clamp(4rem,23vw,9rem)] leading-[0.9] text-[#d9a5a5]">
                60%
              </div>
              <div>
                <h2 className="title-font text-[clamp(1.75rem,10vw,3.5rem)] uppercase leading-[0.95]">
                  Styling &amp; lookbuilding
                </h2>
                <p className="mt-3 text-[0.95rem] uppercase tracking-[0.14em] text-white/72">
                  Runway looks
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="portfolio"
          data-reveal
          className="reveal-section bg-[#f2f2f2] px-3 py-12 text-[#111111] sm:px-6 md:py-20 lg:px-10"
        >
          <SectionIntro
            label="View our latest creations"
            copy="A selection of recent works showcasing my approach to tailoring, sculpted elegance, and statement wardrobe direction."
          />

          <div className={cx(shellClass, "mt-4")}>
            <h2 className="title-font text-left text-[clamp(2.35rem,12vw,6.2rem)] uppercase leading-[0.93] sm:text-center">
              Our creations
            </h2>

            <div className="mt-9 grid items-center gap-4 md:grid-cols-[auto_1fr_auto]">
              <button
                type="button"
                aria-label="Previous creations"
                onClick={() => scrollCarousel(-1)}
                className="hidden h-10 w-10 place-items-center rounded-full border border-[#111111]/14 bg-white text-[#111111] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:grid"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div
                ref={carouselRef}
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-4"
              >
                {creations.map((image, index) => (
                  <article
                    key={image.src}
                    className={cx(
                      "carousel-card min-h-[20rem] min-w-[86%] snap-center overflow-hidden rounded-[1.25rem] bg-[linear-gradient(145deg,#e6d4bd,#d3b08a)] shadow-[0_20px_60px_rgba(17,17,17,0.12)] transition duration-300 hover:shadow-[0_26px_50px_rgba(17,17,17,0.16)] sm:min-w-[78%] md:min-w-[45%] lg:min-h-[clamp(23rem,30vw,32rem)] lg:min-w-[28%]",
                      index % 3 === 0 && "md:-rotate-6",
                      index % 3 === 1 && "md:rotate-6",
                    )}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={
                        image.alt === "Model in dark sculpted dress"
                          ? (e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = footerPortrait;
                            }
                          : undefined
                      }
                    />
                  </article>
                ))}
              </div>

              <button
                type="button"
                aria-label="Next creations"
                onClick={() => scrollCarousel(1)}
                className="hidden h-10 w-10 place-items-center rounded-full bg-[#f1c739] text-[#111111] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:grid"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section
          id="quote"
          data-reveal
          className="section-grid reveal-section grid place-items-center px-3 py-12 sm:px-6 md:py-20 lg:px-10"
        >
          <div className="relative grid aspect-square w-full max-w-[300px] place-items-center sm:max-w-[360px] lg:max-w-[700px]">
            <svg viewBox="0 0 300 300" className="quote-spin absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <path
                  id="quote-circle"
                  d="M150,150 m-110,0 a110,110 0 1,1 220,0 a110,110 0 1,1 -220,0"
                />
              </defs>
              <text className="title-font fill-white text-[1rem] uppercase tracking-[0.08em] sm:text-[1.25rem] lg:text-[1.75rem]">
                <textPath href="#quote-circle">
                  Where elegance and fashion becomes art
                </textPath>
              </text>
            </svg>

            <div className="relative z-10 aspect-[3/4] w-[60%] overflow-hidden rounded-[999px_999px_1.5rem_1.5rem]">
              <img
                src={orbitImage}
                alt="Portrait of model styled in artistic headpiece"
                className="h-full w-full object-cover grayscale"
              />
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          data-reveal
          className="reveal-section overflow-hidden bg-[#f2f2f2] px-3 py-12 text-[#111111] sm:px-6 md:py-20 lg:px-10"
        >
          <div className={cx(shellClass, "grid justify-items-center")}>
            <article className="flower-card mb-2 w-full max-w-[360px] md:mb-[-1.2rem] md:max-w-[430px]">
              <div className="testimonial-content">
                <div className="flex gap-1 text-[#111111]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Sparkles key={index} className="h-4 w-4 fill-current" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-[0.85rem] leading-6 text-[#111111]/76 md:text-[0.92rem]">
                  &ldquo;{testimonials[0].quote}&rdquo;
                </p>
                <h3 className="text-[0.8rem] font-bold uppercase tracking-[0.09em]">
                  {testimonials[0].author}
                </h3>
              </div>
            </article>

            <h2 className="title-font text-left text-[clamp(2.9rem,17vw,9.5rem)] uppercase leading-[0.9] sm:text-center">
              Testimonials
            </h2>

            <div className="mt-5 grid w-full gap-4 md:grid-cols-2 md:gap-8">
              {testimonials.slice(1).map((testimonial) => (
                <article
                  key={testimonial.author}
                  className={cx(
                    "flower-card mx-auto w-full max-w-[300px] md:max-w-[430px]",
                    testimonial.tone === "pink" && "flower-card-pink",
                  )}
                >
                  <div className="testimonial-content">
                    <div className="flex gap-1 text-[#111111]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Sparkles
                          key={index}
                          className="h-4 w-4 fill-current"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <p className="text-[0.85rem] leading-6 text-[#111111]/76 md:text-[0.92rem]">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <h3 className="text-[0.8rem] font-bold uppercase tracking-[0.09em]">
                      {testimonial.author}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer
        id="footer"
        data-reveal
        className="section-grid reveal-section px-3 pb-5 pt-8 sm:px-6 lg:px-10"
      >
        <div
          className="absolute z-[60]"
          style={{
            left: "8vw",
            bottom: "22vh",
          }}
        >
          <StampBadge />
        </div>

        <div className={cx(shellClass, "grid gap-6")}>
          <div className="title-font grid gap-2 text-center text-[clamp(2rem,4.5vw,4rem)] uppercase text-[#efdddd] md:grid-cols-[1fr_auto_1fr] md:items-center md:text-left">
            <span className="md:justify-self-start">Thank You</span>
            <a href="#hero" className="inline-flex items-center justify-center gap-2">
              <Flower2 className="h-5 w-5 text-[#d9a5a5]" aria-hidden="true" />
              <span>Carlos Fashion</span>
            </a>
            <span className="md:justify-self-end">For Viewing</span>
          </div>

          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="relative flex min-h-[16rem] items-end justify-center md:min-h-[21rem]">
              <img
                src={footerPortrait}
                alt="Editorial fashion portrait"
                className="h-64 w-full max-w-[270px] object-contain object-bottom grayscale md:h-[24rem] md:max-w-[360px]"
              />
            </div>

            <div className="grid justify-items-center gap-7 uppercase md:justify-items-start">
              <nav aria-label="Footer">
                <ul className="grid list-none justify-items-center gap-3 p-0 text-[0.92rem] md:justify-items-start">
                  {navLinks.map((link) => (
                    <li key={`footer-${link.href}`}>
                      <a href={link.href} className="transition hover:text-[#efdddd]">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex gap-2" aria-label="Social media">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="social-link"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                ))}
              </div>

              <a
                href="#hero"
                className="inline-flex items-center gap-2 rounded-full border border-white/14 px-4 py-2 text-[0.72rem] font-bold tracking-[0.12em] transition hover:-translate-y-0.5 hover:border-[#d9a5a5]/60 hover:text-[#efdddd]"
              >
                Back to top
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <p className="text-center text-[0.72rem] text-white/72 md:text-left">
            {new Date().getFullYear()} Copyright Carlos Fashion. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

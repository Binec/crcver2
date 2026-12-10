import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Minus,
  Phone,
  Pill,
  Plus,
  ShieldCheck,
  Star,
  UsersRound,
  X,
  ZoomIn,
} from "lucide-react";
import { ArrowLink } from "./components/ArrowButton";
import InsuranceForm from "./components/InsuranceForm";
import {
  admissionsSteps,
  facilityImages,
  faqs,
  insuranceLogos,
  PHONE_DISPLAY,
  PHONE_LINK,
  programs,
  reviews,
  rightForYou,
  SECURE_FORM,
  standoutItems,
  team,
  treatmentServices,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function FoldMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m2 5 20-3-7 20-4-11L2 5Z" fill="currentColor" opacity=".35" />
      <path d="m2 5 9 6L22 2 2 5Z" fill="currentColor" />
      <path d="m11 11 4 11L22 2 11 11Z" fill="currentColor" opacity=".7" />
      <path d="M11 11 22 2" stroke="currentColor" strokeWidth=".6" />
    </svg>
  );
}

function PaperCrane({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`paper-crane ${className}`}
      viewBox="0 0 320 250"
      fill="none"
      aria-hidden="true"
    >
      <path d="m146 132 123-112-47 142-76-30Z" fill="#f5d07f" />
      <path d="m146 132 123-112-81 138-42-26Z" fill="#f1b753" />
      <path d="m146 132-119-83 61 123 58-40Z" fill="#f3c367" />
      <path d="M27 49 146 132l-28 51L27 49Z" fill="#dd9f3a" />
      <path d="m88 172 58-40 42 26-35 56-65-42Z" fill="#f1b753" />
      <path d="m118 183 28-51 7 82-35-31Z" fill="#96691b" />
      <path d="m88 172 30 11-97 16 67-27Z" fill="#f5d07f" />
      <path d="m153 214 35-56 40-14 39-61-13 64-101 67Z" fill="#f3c367" />
      <path d="m188 158 40-14 39-61-29 71-85 60 35-56Z" fill="#dd9f3a" />
      <path d="m267 83 27 7 13 24-40-31Z" fill="#f5d07f" />
      <path d="m267 83-5 22 45 9-40-31Z" fill="#96691b" />
      <path
        d="m146 132 42 26M146 132l7 82M88 172l30 11"
        stroke="#fef9ee"
        strokeOpacity=".35"
      />
    </svg>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow${light ? " light" : ""}`}>
      <FoldMark />
      {children}
    </p>
  );
}

function PhoneLink({
  inverse = false,
  className = "",
}: {
  inverse?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`phone-link${inverse ? " inverse" : ""} ${className}`}
      href={PHONE_LINK}
    >
      <span className="phone-circle" aria-hidden="true">
        <Phone />
      </span>
      <strong>{PHONE_DISPLAY}</strong>
    </a>
  );
}

const navItems = [
  { label: "About Us", href: "#why-create" },
  {
    label: "Our Programs",
    href: "#programs",
    children: [
      { label: "Partial Hospitalization (PHP)", href: "#php" },
      { label: "Intensive Outpatient (IOP)", href: "#iop" },
      { label: "Dual Diagnosis Treatment", href: "#dual-diagnosis" },
      {
        label: "Substance Abuse Treatment",
        href: "https://createrecoverycenter.com/substance-abuse-treatment-los-angeles/",
      },
      {
        label: "Mental Health Treatment",
        href: "https://createrecoverycenter.com/mental-health-treatment-los-angeles/",
      },
      {
        label: "Evening IOP",
        href: "https://createrecoverycenter.com/evening-iop-los-angeles/",
      },
      {
        label: "Medication-Assisted Treatment",
        href: "https://createrecoverycenter.com/medication-assisted-treatment/",
      },
    ],
  },
  { label: "Areas We Serve", href: "#location" },
  {
    label: "Resources",
    href: "#faq",
    children: [
      { label: "Frequently Asked Questions", href: "#faq" },
      {
        label: "Life After Addiction",
        href: "https://createrecoverycenter.com/life-after-addiction-what-recovery-really-looks-like/",
      },
      {
        label: "Getting Started With Treatment",
        href: "https://createrecoverycenter.com/how-to-get-started-with-outpatient-treatment-los-angeles/",
      },
      {
        label: "View All Resources",
        href: "https://createrecoverycenter.com/blog/",
      },
    ],
  },
  {
    label: "Admissions",
    href: "#admissions",
    children: [
      { label: "Accepted Insurances", href: "#insurance" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSubmenu(null);
      }
    };
    const onClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setSubmenu(null);
        setMenuOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setSubmenu(null);
  };

  return (
    <header
      className={`site-header${scrolled ? " scrolled" : ""}`}
      ref={headerRef}
    >
      <div className="topbar">
        <div className="wrap topbar-inner">
          <p>
            <span className="live-dot" aria-hidden="true" />
            100% Confidential Admissions{" "}
            <span className="topbar-separator">/</span> 24/7
          </p>
          <a href={PHONE_LINK}>
            <Phone size={12} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="wrap navbar">
        <a
          href="#top"
          className="brand"
          aria-label="Create Recovery Center home"
          onClick={closeMenu}
        >
          <img
            src="/images/logo.png"
            alt="Create Recovery Center"
            width="244"
            height="46"
          />
        </a>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`main-nav${menuOpen ? " open" : ""}`}
        >
          <ul className="nav-list">
            {navItems.map((item) => (
              <li
                key={item.label}
                className={`nav-item${submenu === item.label ? " open" : ""}`}
                onMouseEnter={() => {
                  if (window.innerWidth > 1080 && item.children)
                    setSubmenu(item.label);
                }}
                onMouseLeave={() => {
                  if (window.innerWidth > 1080) setSubmenu(null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setSubmenu(null);
                }}
              >
                <div className="nav-parent">
                  <a href={item.href} className="nav-link" onClick={closeMenu}>
                    {item.label}
                  </a>
                  {item.children && (
                    <button
                      type="button"
                      className="submenu-toggle"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={submenu === item.label}
                      aria-controls={`nav-${item.label.replace(/ /g, "-")}`}
                      onClick={() =>
                        setSubmenu(submenu === item.label ? null : item.label)
                      }
                    >
                      <ChevronDown size={12} />
                    </button>
                  )}
                </div>
                {item.children && (
                  <ul
                    id={`nav-${item.label.replace(/ /g, "-")}`}
                    className="nav-dropdown"
                    hidden={submenu !== item.label}
                  >
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a href={child.href} onClick={closeMenu}>
                          {child.label}
                          <ArrowUpRight size={14} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <ArrowLink
            href="#verify"
            inverse
            small
            className="mobile-menu-cta"
            onClick={closeMenu}
          >
            Verify Insurance
          </ArrowLink>
        </nav>
        <div className="nav-actions">
          <ArrowLink href="#verify" inverse small className="desktop-menu-cta">
            Verify Insurance
          </ArrowLink>
          <button
            type="button"
            className="menu-toggle"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSubmenu(null);
            }}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  // The video is decorative: it loops muted, stays on its poster frame for
  // visitors who prefer reduced motion, and keeps the poster if autoplay is
  // blocked or the file fails to load.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) video.pause();
    else video.play().catch(() => undefined);
  }, [reducedMotion]);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-folds" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-media">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          aria-label="A supportive conversation during a therapy session"
        >
          <source src="/videos/therapy.mp4" type="video/mp4" />
        </video>
        <div className="hero-media-shade" />
      </div>
      <svg
        className="hero-crease"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M 605.8 0 L 460 1000"
          fill="none"
          stroke="#f1b753"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={reducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.25, ease, delay: 0.15 }}
        />
      </svg>
      <div className="wrap hero-inner">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: reducedMotion ? 0 : 0.12 },
            },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease }}
          >
            <Eyebrow light>Outpatient care in West Los Angeles</Eyebrow>
          </motion.div>
          <motion.h1
            id="hero-title"
            variants={{
              hidden: { opacity: 0, y: reducedMotion ? 0 : 28 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.9, ease }}
          >
            <span>Create</span> your
            <br />
            next chapter.
          </motion.h1>
          <motion.p
            className="hero-lead"
            variants={{
              hidden: { opacity: 0, y: reducedMotion ? 0 : 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8, ease }}
          >
            Compassionate outpatient treatment for mental health and substance
            use, with flexible PHP and IOP programs built around your life.
          </motion.p>
          <motion.div
            className="hero-actions"
            variants={{
              hidden: { opacity: 0, y: reducedMotion ? 0 : 16 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease }}
          >
            <PhoneLink inverse />
            <ArrowLink href="#verify" inverse>
              Verify Your Insurance
            </ArrowLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function RightForYou() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="section right-section"
      id="right-for-you"
      aria-labelledby="right-title"
    >
      <div className="wrap">
        <Reveal className="section-heading centered">
          <Eyebrow>Personalized outpatient care</Eyebrow>
          <h2 id="right-title">
            Is Outpatient Treatment
            <br />
            Right for You?
          </h2>
          <p>
            Substance use and mental health concerns develop slowly. When
            anxiety, mood changes, stress, burnout, or alcohol and drug use
            begin to impact daily life, personalized outpatient care can meet
            you where you are.
          </p>
        </Reveal>
        <div className="right-layout">
          <Reveal className="right-visual">
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={rightForYou[active].image}
                alt={rightForYou[active].shortTitle}
                loading="lazy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>
          </Reveal>
          <Reveal className="right-accordion" delay={0.1}>
            {rightForYou.map((item, index) => (
              <article
                key={item.title}
                className={`right-item${active === index ? " active" : ""}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={active === index}
                    aria-controls={`right-answer-${index}`}
                    onClick={() => setActive(index)}
                  >
                    <span className="item-index">0{index + 1}</span>
                    <span>{item.title}</span>
                    {active === index ? <Minus /> : <Plus />}
                  </button>
                </h3>
                <div
                  id={`right-answer-${index}`}
                  className={`expanding-answer${active === index ? " open" : ""}`}
                  aria-hidden={active !== index}
                >
                  <div>
                    <p>{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
            <a className="text-link" href="#verify">
              Find the support you need <ArrowUpRight size={17} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Location() {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const facility = facilityImages[index];
  const move = (direction: number) =>
    setIndex(
      (current) =>
        (current + direction + facilityImages.length) % facilityImages.length,
    );

  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );

  const openGallery = () => {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  };

  return (
    <section
      className="section location-section"
      id="location"
      aria-labelledby="location-title"
    >
      <div className="wrap location-layout">
        <Reveal className="location-copy">
          <Eyebrow>West Los Angeles</Eyebrow>
          <h2 id="location-title">
            Outpatient Treatment
            <br />
            in West Los Angeles
          </h2>
          <p className="section-lead">
            A place to feel understood.
            <br />
            Space to move forward.
          </p>
          <p>
            Located near Playa Vista and the Westside's major employment
            centers, including the area often referred to as Silicon Beach,
            Create Recovery provides outpatient treatment that's accessible for
            those balancing school, work, family, and daily responsibilities.
          </p>
          <p>
            Our{" "}
            <a
              className="inline-link"
              href="https://createrecoverycenter.com/evening-iop-los-angeles/"
              target="_blank"
              rel="noreferrer"
            >
              evening IOP
            </a>{" "}
            fits around work, careers, and real-life responsibilities. We
            welcome clients from Playa Vista, Culver City, Mar Vista, Venice,
            and Santa Monica.
          </p>
          <p>
            Create Recovery offers a relaxed, safe, and non-judgmental
            environment that feels more like home than a facility. It is where
            you can slow down, reset, and move toward healing.
          </p>
          <ArrowLink
            href="https://www.google.com/maps/search/?api=1&query=Create+Recovery+Center+5300A+Beethoven+Street+Los+Angeles+CA+90066"
            external
            small
          >
            Get Directions
          </ArrowLink>
        </Reveal>
        <Reveal className="facility-gallery" delay={0.12}>
          <button
            type="button"
            className="facility-main"
            onClick={openGallery}
            aria-label={`View photo: ${facility.title}`}
          >
            <img
              key={index}
              src={facility.image}
              alt={facility.alt}
              loading="lazy"
            />
            <span className="gallery-zoom">
              <ZoomIn size={20} />
            </span>
          </button>
          <div className="facility-caption">
            <div>
              <small>{facility.category}</small>
              <h3>{facility.title}</h3>
            </div>
            <span>0{index + 1} / 03</span>
          </div>
          <div
            className="facility-thumbnails"
            aria-label="Choose a facility photo"
          >
            {facilityImages.map((image, imageIndex) => (
              <button
                type="button"
                key={image.title}
                className={index === imageIndex ? "active" : ""}
                aria-label={`Show ${image.title}`}
                aria-pressed={index === imageIndex}
                onClick={() => setIndex(imageIndex)}
              >
                <img src={image.image} alt={image.title} loading="lazy" />
              </button>
            ))}
          </div>
          <p className="gallery-hint">
            <ZoomIn size={13} /> Select a photo to explore our space.
          </p>
        </Reveal>
      </div>
      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-label="Facility photo gallery"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        <div className="gallery-dialog-inner">
          <button
            type="button"
            className="gallery-close"
            aria-label="Close gallery"
            onClick={() => dialogRef.current?.close()}
          >
            <X />
          </button>
          <img src={facility.image} alt={facility.alt} />
          <div className="gallery-dialog-footer">
            <div>
              <small>{facility.category}</small>
              <h2>{facility.title}</h2>
              <p>
                {index + 1} of {facilityImages.length}
              </p>
            </div>
            <div className="round-controls">
              <button
                type="button"
                aria-label="Previous facility photo"
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next facility photo"
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

function Reviews() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const review = reviews[index];
  const move = (direction: number) =>
    setIndex(
      (current) => (current + direction + reviews.length) % reviews.length,
    );
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section
      className="section reviews-section"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="wrap reviews-layout">
        <Reveal className="reviews-intro">
          <Eyebrow>Real people. Real progress.</Eyebrow>
          <h2 id="reviews-title">
            What Are Our Clients Saying About Create Recovery
          </h2>
          <p>
            Here is a glimpse at just a few real stories of real healing with
            Create Recovery.
          </p>
          <div className="review-score">
            <strong>5-Star</strong>
            <div>
              <span className="stars" role="img" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} />
                ))}
              </span>
              <small>Rated client experiences</small>
            </div>
          </div>
        </Reveal>
        <Reveal className="review-carousel" delay={0.12}>
          <div className="review-quote-mark" aria-hidden="true">
            &ldquo;
          </div>
          <div
            className="review-stage"
            aria-live="polite"
            aria-atomic="true"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <blockquote>{review.text}</blockquote>
                <figcaption>
                  <span className="review-avatar">
                    {review.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span>
                    <strong>{review.name}</strong>
                    <small>Google review</small>
                  </span>
                  <BadgeCheck size={20} />
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="review-controls">
            <span>
              0{index + 1} <span>/ 0{reviews.length}</span>
            </span>
            <div className="review-dots">
              {reviews.map((item, dot) => (
                <button
                  type="button"
                  key={item.name}
                  aria-label={`Read review from ${item.name}`}
                  aria-pressed={dot === index}
                  className={dot === index ? "active" : ""}
                  onClick={() => setIndex(dot)}
                />
              ))}
            </div>
            <div className="round-controls">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      className="section faq-section"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="wrap faq-layout">
        <Reveal className="faq-intro">
          <Eyebrow>A little more clarity</Eyebrow>
          <h2 id="faq-title">
            Answers About Create Recovery's Outpatient Treatment
          </h2>
          <p>
            Still have a question? Our admissions team is available for a
            confidential, no-pressure conversation.
          </p>
          <PhoneLink />
        </Reveal>
        <Reveal className="faq-list" delay={0.1}>
          <p className="faq-label">Frequently asked questions</p>
          {faqs.map((faq, index) => (
            <article
              className={`faq-item${open === index ? " open" : ""}`}
              key={faq.question}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <span className="item-index">0{index + 1}</span>
                  <span>{faq.question}</span>
                  {open === index ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div
                className={`expanding-answer${open === index ? " open" : ""}`}
                id={`faq-answer-${index}`}
                aria-hidden={open !== index}
              >
                <div>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const [showCall, setShowCall] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowCall(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <footer className="site-footer" id="contact">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a href="#top" aria-label="Create Recovery Center home">
              <img
                src="/images/logo.png"
                alt="Create Recovery Center"
                width="260"
                height="50"
              />
            </a>
            <p>
              Top-rated PHP &amp; IOP outpatient programs designed to fit your
              life. Confidential, evidence-based care, 24/7 admissions.
            </p>
            <PhoneLink inverse />
            <a href="mailto:admissions@createrecoverycenter.com">
              <Mail />
              admissions@createrecoverycenter.com
            </a>
            <p className="footer-location">
              <MapPin />
              West Los Angeles, California
            </p>
          </div>
          <div className="footer-column">
            <h2>On This Page</h2>
            <a href="#programs">Programs</a>
            <a href="#why-create">Why Create</a>
            <a href="#treatment">What to Expect</a>
            <a href="#location">Our Location</a>
            <a href="#reviews">Reviews</a>
            <a href="#team">Our Team</a>
          </div>
          <div className="footer-column">
            <h2>Our Programs</h2>
            <a href={programs[0].href} target="_blank" rel="noreferrer">
              Partial Hospitalization (PHP)
            </a>
            <a href={programs[1].href} target="_blank" rel="noreferrer">
              Intensive Outpatient (IOP)
            </a>
            <a
              href="https://createrecoverycenter.com/evening-iop-los-angeles/"
              target="_blank"
              rel="noreferrer"
            >
              Evening IOP
            </a>
            <a href={programs[2].href} target="_blank" rel="noreferrer">
              Dual Diagnosis Treatment
            </a>
          </div>
          <div className="footer-column">
            <h2>Resources</h2>
            <a href="#verify">Free Insurance Verification</a>
            <a href="#admissions">Admissions 24/7</a>
            <a
              href="https://createrecoverycenter.com/about-us/"
              target="_blank"
              rel="noreferrer"
            >
              About Create Recovery
            </a>
            <a href="#faq">Frequently Asked Questions</a>
            <a
              href="https://createrecoverycenter.com/privacy-policy/"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="wrap footer-credentials">
          <span>
            <Award />
            Joint Commission Accredited
          </span>
          <span>
            <LockKeyhole />
            HIPAA Compliant
          </span>
          <span>
            <ShieldCheck />
            Insurance Accepted
          </span>
          <span>
            <BadgeCheck />
            Cash Pay Options
          </span>
        </div>
        <div className="wrap footer-bottom">
          <p>
            Copyright &copy; {new Date().getFullYear()} Create Recovery Center.
            All rights reserved.
          </p>
          <a href="#top">
            Back to top <ArrowUpRight size={16} />
          </a>
        </div>
      </footer>
      <a
        className={`phone-fab${showCall ? " show" : ""}`}
        href={PHONE_LINK}
        aria-label={`Call ${PHONE_DISPLAY}`}
      >
        <Phone size={21} />
      </a>
    </>
  );
}

const serviceIcons = [
  ClipboardCheck,
  UsersRound,
  Brain,
  Pill,
  BriefcaseBusiness,
  Anchor,
];
const therapyNames = [
  "1-on-1 Counseling",
  "CBT",
  "DBT",
  "Medication Management",
  "Case Management",
  "Family & Group Therapy",
  "Dual-Diagnosis Treatment",
  "Evening IOP",
  "Aftercare",
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <div className="trust-band" aria-label="Program benefits">
            <ul className="wrap">
              <li>
                <BadgeCheck />
                Joint Commission-accredited
              </li>
              <li>
                <ShieldCheck />
                Most PPO plans accepted
              </li>
              <li>
                <CalendarDays />
                Same-day admissions
              </li>
              <li>
                <Clock3 />
                Day &amp; Evening IOP
              </li>
            </ul>
          </div>

          <section
            className="section programs-section"
            id="programs"
            aria-labelledby="programs-title"
          >
            <div className="wrap">
              <Reveal className="section-heading split-heading">
                <div>
                  <Eyebrow>Outpatient treatment programs</Eyebrow>
                  <h2 id="programs-title">
                    Structured Care
                    <br />
                    That Fits Your Life
                  </h2>
                </div>
                <p>
                  Structured outpatient treatment programs in Los Angeles
                  provide clinical care several times a week while allowing you
                  to live at home and maintain your daily responsibilities.
                  Addiction and mental health treatment can be coordinated under
                  a single care program.
                </p>
              </Reveal>
              <div className="program-grid">
                {programs.map((program, index) => (
                  <Reveal
                    className="program-column"
                    key={program.id}
                    delay={index * 0.09}
                  >
                    <article id={program.id}>
                      <div className="program-image">
                        <img
                          src={program.image}
                          alt={`${program.title} at Create Recovery Center`}
                          loading="lazy"
                        />
                      </div>
                      <div className="program-kicker">
                        <span>0{index + 1}</span>
                        {program.eyebrow}
                      </div>
                      <h3>{program.title}</h3>
                      <p className="program-schedule">
                        <Clock3 />
                        {program.schedule}
                      </p>
                      <p className="program-description">
                        {program.description}
                      </p>
                      <ul className="program-features">
                        {program.features.map((feature) => (
                          <li key={feature}>
                            <Check />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <ArrowLink href={program.href} external small>
                        Learn More
                      </ArrowLink>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section life-section"
            id="why-create"
            aria-labelledby="life-title"
          >
            <div className="life-background-fold" aria-hidden="true" />
            <div className="wrap life-layout">
              <Reveal className="life-visual">
                <img
                  src="/images/original-30.jpg"
                  alt="Two women sharing a supportive conversation"
                  loading="lazy"
                />
                <p className="photo-caption">
                  <HeartHandshake size={17} />
                  Care without pressing pause.
                </p>
              </Reveal>
              <Reveal className="life-copy" delay={0.1}>
                <Eyebrow>Why outpatient treatment works</Eyebrow>
                <h2 id="life-title">
                  Meaningful Care
                  <br />
                  for Those With
                  <br />
                  Full Lives
                </h2>
                <p className="section-lead">
                  Outpatient rehab in Los Angeles allows you to receive
                  meaningful clinical care while showing up for your daily life.
                </p>
                <p>
                  You receive therapy, medication, community, and tools for
                  stabilization, similar services as residential treatment,
                  without putting your life on hold. For many, outpatient
                  treatment provides the clinical structure and oversight needed
                  to make meaningful growth while continuing to live at home and
                  maintain daily responsibilities.
                </p>
                <dl className="life-features">
                  <div>
                    <dt>Clinical structure</dt>
                    <dd>Consistent, licensed care</dd>
                  </div>
                  <div>
                    <dt>Real community</dt>
                    <dd>Support from peers</dd>
                  </div>
                  <div>
                    <dt>Real flexibility</dt>
                    <dd>Day and evening options</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </section>

          <RightForYou />

          <section
            className="section treatment-section"
            id="treatment"
            aria-labelledby="treatment-title"
          >
            <div className="wrap treatment-layout">
              <Reveal className="treatment-intro">
                <Eyebrow>One coordinated plan</Eyebrow>
                <h2 id="treatment-title">
                  What Happens in Outpatient Rehab in Los Angeles?
                </h2>
                <p>
                  Treatment at Create Recovery combines clinical care and
                  practical recovery services, so you receive everything below
                  in one coordinated plan.
                </p>
                <div className="treatment-actions">
                  <ArrowLink href="#verify">Explore Your Options</ArrowLink>
                  <PhoneLink />
                </div>
                <PaperCrane className="treatment-crane" />
              </Reveal>
              <div className="service-list">
                {treatmentServices.map((service, index) => {
                  const Icon = serviceIcons[index];
                  return (
                    <Reveal key={service.title} delay={index * 0.035}>
                      <article>
                        <Icon className="service-icon" />
                        <div>
                          <h3>{service.title}</h3>
                          <p>{service.text}</p>
                        </div>
                        <span className="service-index">0{index + 1}</span>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
            <div
              className="therapy-marquee"
              aria-label="Therapies and services"
            >
              <div>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                    {therapyNames.map((name) => (
                      <li key={name}>
                        <span />
                        {name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section standout-section"
            id="the-create-difference"
            aria-labelledby="standout-title"
          >
            <div className="standout-fold" aria-hidden="true" />
            <div className="wrap standout-layout">
              <Reveal className="standout-copy">
                <Eyebrow light>How to choose an outpatient program</Eyebrow>
                <h2 id="standout-title">
                  Why <span>Create</span>
                  <br />
                  Recovery?
                </h2>
                <p>
                  Look for state licensure, third-party accreditation, a
                  licensed clinical team, integrated substance use and mental
                  health care, and a schedule that fits your life. Here is how
                  Create Recovery stands out.
                </p>
              </Reveal>
              <Reveal className="standout-list" delay={0.1}>
                <p className="small-label">What makes us different</p>
                <h3>What Makes Create Recovery Stand Out?</h3>
                <ul>
                  {standoutItems.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          <Location />
          <Reviews />

          <section
            className="section team-section"
            id="team"
            aria-labelledby="team-title"
          >
            <div className="wrap">
              <Reveal className="section-heading split-heading">
                <div>
                  <Eyebrow>Licensed &amp; credentialed</Eyebrow>
                  <h2 id="team-title">Meet Our Team</h2>
                </div>
                <p>
                  Our licensed and credentialed clinicians and staff lead your
                  care from your first call through aftercare.
                </p>
              </Reveal>
              <div className="team-grid">
                {team.map((member, index) => (
                  <Reveal key={member.name} delay={(index % 4) * 0.07}>
                    <article className="team-member">
                      <div className="team-photo">
                        <img
                          src={member.image}
                          alt={`${member.name}, ${member.role} at Create Recovery Center`}
                          loading="lazy"
                        />
                      </div>
                      <h3>{member.name}</h3>
                      <p>{member.role}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section admissions-section"
            id="admissions"
            aria-labelledby="admissions-title"
          >
            <div className="admissions-fold" aria-hidden="true" />
            <div className="wrap">
              <Reveal className="section-heading centered">
                <Eyebrow>A simple, supportive process</Eyebrow>
                <h2 id="admissions-title">
                  What Happens After
                  <br />
                  You Reach Out?
                </h2>
                <p>
                  Here is an overview of what you can expect when you reach out
                  to us at Create Recovery.
                </p>
              </Reveal>
              <div className="steps-grid">
                {admissionsSteps.map((step, index) => (
                  <Reveal key={step.title} delay={index * 0.08}>
                    <article className="admission-step">
                      <div className="step-top">
                        <span>0{index + 1}</span>
                        {index < 3 ? <ArrowRight /> : <Check />}
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
              <Reveal className="center-actions">
                <PhoneLink />
                <ArrowLink href="#verify">
                  Verify Your Insurance Confidentially
                </ArrowLink>
              </Reveal>
            </div>
          </section>

          <section
            className="section insurance-section"
            id="insurance"
            aria-labelledby="insurance-title"
          >
            <div className="wrap insurance-layout">
              <Reveal className="insurance-copy">
                <Eyebrow>Insurance &amp; accessibility</Eyebrow>
                <h2 id="insurance-title">
                  Insurance Can Help Cover Outpatient Treatment
                </h2>
                <p className="section-lead">
                  Many PPO plans include benefits for outpatient behavioral
                  health care, including PHP and IOP. Create Recovery's
                  insurance team will verify your benefits quickly and
                  confidentially.
                </p>
                <p>
                  Verification is only for your information. You are not
                  required to commit or decide anything right away.
                </p>
                <p className="insurance-logo-heading">
                  We work with many PPO plans
                </p>
                <div className="insurance-logos">
                  {insuranceLogos.map((logo) => (
                    <div key={logo.name}>
                      <img src={logo.image} alt={logo.name} loading="lazy" />
                    </div>
                  ))}
                </div>
                <p className="insurance-note">
                  Don't see your provider? Our admissions team can still help
                  you understand your options.
                </p>
                <div className="insurance-actions">
                  <ArrowLink href={SECURE_FORM} external small>
                    Verify Your Insurance
                  </ArrowLink>
                  <a className="text-link" href={PHONE_LINK}>
                    {PHONE_DISPLAY}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </Reveal>
              <Reveal className="insurance-form-wrap" delay={0.12}>
                <div id="verify">
                  <InsuranceForm />
                </div>
              </Reveal>
            </div>
          </section>

          <section className="closing-cta" aria-labelledby="cta-title">
            <div className="closing-fold" aria-hidden="true" />
            <Reveal className="wrap cta-inner">
              <Eyebrow light>Start your recovery today</Eyebrow>
              <h2 id="cta-title">
                Call now to verify
                <br />
                your insurance.
              </h2>
              <p className="cta-lead">
                Our admissions team is available 24/7, 100% confidential.
                <br />
                You do not need to have everything figured out to take the next
                step.
              </p>
              <PhoneLink inverse className="cta-phone" />
              <ul className="cta-checks">
                <li>
                  <Check />
                  Most private insurance accepted
                </li>
                <li>
                  <Check />
                  Exceptional remission rates
                </li>
                <li>
                  <Check />
                  Career and educational planning
                </li>
              </ul>
              <div className="cta-credentials">
                <span>
                  <Clock3 />
                  24/7 Admissions
                </span>
                <span>
                  <Award />
                  Joint Commission Accredited
                </span>
              </div>
            </Reveal>
          </section>

          <Faq />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion as Motion, useScroll } from "framer-motion";
import {
  Phone,
  MapPin,
  Menu,
  X,
  Heart,
  Leaf,
  ChevronUp,
  ChevronDown,
  HeartPulse,
  Flower2,
  Baby,
  BookOpen,
  Trees,
  HandHeart,
  Users,
  Ribbon,
  HelpingHand,
  Check,
  Download,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { whatsappEnquiry } from "../services/enquiries";
import { org, faqs, reports } from "../data/content";
const icons = {
  HeartPulse,
  Flower2,
  Baby,
  BookOpen,
  Trees,
  HandHeart,
  Users,
  Ribbon,
  HelpingHand,
  Leaf,
};
export function Icon({ name, ...rest }) {
  const Component = icons[name] || Leaf;
  return <Component {...rest} />;
}
export function Reveal({ children, className = "" }) {
  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </Motion.div>
  );
}
export function Heading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <Leaf size={15} />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{eyebrow}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <Leaf className="hero-leaf" aria-hidden="true" />
    </section>
  );
}
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Avinya Foundation home">
      <span className="brand-art">
        <img src="/assets/logo.webp" alt="" />
      </span>
      <span>
        <strong>AVINYA</strong>
        <small>F O U N D A T I O N</small>
      </span>
    </Link>
  );
}
const nav = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/programmes", "Our programmes"],
  ["/impact", "Our impact"],
  ["/get-involved", "Get involved"],
  ["/contact", "Contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const find = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return true;
      }
      return false;
    };
    if (find()) return;
    const observer = new MutationObserver(() => {
      if (find()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    function key(e) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab") {
        const els = [
          buttonRef.current,
          ...menuRef.current.querySelectorAll("a"),
        ];
        const i = els.indexOf(document.activeElement);
        if (e.shiftKey && i === 0) {
          e.preventDefault();
          els.at(-1).focus();
        } else if (!e.shiftKey && i === els.length - 1) {
          e.preventDefault();
          els[0].focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="topbar">
        <div className="container">
          <span>
            <MapPin size={14} />
            Rooted in Maharashtra. United for humanity.
          </span>
          <a href="tel:+917709909735">
            <Phone size={14} />
            {org.phoneDisplay}
          </a>
        </div>
      </div>
      <header>
        <div className="container header-inner">
          <div onClick={() => setOpen(false)}>
            <Brand />
          </div>
          <button
            ref={buttonRef}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            ref={menuRef}
            id="navigation"
            onClick={(e) => {
              if (e.target.closest("a")) setOpen(false);
            }}
            className={open ? "nav open" : "nav"}
            aria-label="Main navigation"
          >
            {nav.map(([url, label]) => (
              <NavLink key={url} to={url} end={url === "/"}>
                {label}
              </NavLink>
            ))}
            <Link to="/donate" className="button orange">
              <Heart size={16} />
              Donate now
            </Link>
          </nav>
        </div>
        <Motion.div
          className="scroll-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>{org.tagline}</p>
          <p className="footer-note">
            A community-centred commitment to dignity, opportunity and lasting
            change.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          {[
            ["/about", "Our story"],
            ["/team", "Our leadership"],
            ["/campaigns", "Campaigns & events"],
            ["/gallery", "Gallery"],
            ["/news", "News & updates"],
            ["/reports", "Reports & transparency"],
          ].map(([url, label]) => (
            <Link key={url} to={url}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Make a difference</h3>
          <Link to="/get-involved">Volunteer with us</Link>
          <Link to="/get-involved?interest=Partnership">Partner with us</Link>
          <Link to="/donate">Support our work</Link>
          <Link to="/faq">Frequently asked questions</Link>
          <Link to="/programmes">Our programmes</Link>
        </div>
        <div>
          <h3>Let’s connect</h3>
          <p>{org.address}</p>
          <a href="tel:+917709909735">{org.phoneDisplay}</a>
          <Link to="/contact">Make an enquiry</Link>
          <Link to="/contact?interest=General%20enquiry">
            Request Foundation updates
          </Link>
          <p className="footer-note">
            Registration year: 2022
            <br />
            Official email and social channels await confirmation.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Avinya Foundation. All rights reserved.
        </span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/donation-policy">Donation policy</Link>
        </div>
      </div>
    </footer>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">
            A little of your time. A world of possibility.
          </span>
          <h2>
            Be part of a more
            <br />
            compassionate tomorrow.
          </h2>
          <p>Bring your skills, your ideas and your commitment to humanity.</p>
        </div>
        <div className="cta-buttons">
          <Link className="button orange" to="/get-involved">
            Get involved
          </Link>
          <Link className="button outline light" to="/contact">
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}
export function ProgrammeCard({ programme: p }) {
  return (
    <Reveal className="programme-card">
      <div className="card-top">
        <span className="icon-box">
          <Icon name={p.icon} />
        </span>
        <span className="category">{p.category}</span>
      </div>
      <h3>
        <Link to={"/programmes/" + p.slug}>{p.name}</Link>
      </h3>
      <p>{p.summary}</p>
      <Link className="text-link" to={"/programmes/" + p.slug}>
        Explore this focus area <span aria-hidden="true">+</span>
      </Link>
    </Reveal>
  );
}
export function FAQ({ limit }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={19} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Downloads() {
  return (
    <div className="grid two">
      {reports.map((r) => (
        <a
          className="download-card"
          key={r.file}
          href={"/assets/" + r.file}
          target="_blank"
          rel="noreferrer"
        >
          <Download />
          <div>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <span className="text-link">Open source document · PDF</span>
          </div>
        </a>
      ))}
    </div>
  );
}
export function EnquiryForm({ kind = "Contact" }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [draft, setDraft] = useState(null);
  const interest = new URLSearchParams(useLocation().search).get("interest");
  function submit(data) {
    const message = `Avinya Foundation — ${kind} enquiry\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nInterest: ${data.interest}\nMessage: ${data.message}`;
    setDraft(message);
  }
  return (
    <form className="enquiry-form" onSubmit={handleSubmit(submit)} noValidate>
      <h2>
        {kind === "Volunteer"
          ? "Let’s find your way to help."
          : "Start a conversation."}
      </h2>
      <p>
        Complete this form to prepare a WhatsApp enquiry. Review it, then send
        it directly to the Foundation.
      </p>
      <div className="grid two">
        <Field label="Full name" error={errors.name}>
          <input
            autoComplete="name"
            {...register("name", {
              required: "Please enter your name.",
              minLength: {
                value: 2,
                message: "Enter at least two characters.",
              },
            })}
          />
        </Field>
        <Field label="Email address" error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            {...register("email", {
              required: "Please enter an email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <input
            type="tel"
            autoComplete="tel"
            {...register("phone", {
              required: "Please enter your phone number.",
              pattern: {
                value: /^\+?[\d\s()-]{10,18}$/,
                message: "Enter a valid phone number.",
              },
            })}
          />
        </Field>
        <Field label="I’m interested in" error={errors.interest}>
          <select
            defaultValue={interest || ""}
            {...register("interest", { required: "Choose an enquiry topic." })}
          >
            <option value="" disabled>
              Select a topic
            </option>
            {[
              "Volunteering",
              "Partnership",
              "Healthcare",
              "Education",
              "Community support",
              "Donation",
              "General enquiry",
            ].map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Your message" error={errors.message}>
        <textarea
          rows="5"
          {...register("message", {
            required: "Please tell us how you would like to connect.",
            minLength: {
              value: 15,
              message: "Please include at least 15 characters.",
            },
          })}
        />
      </Field>
      <label className="checkbox">
        <input
          type="checkbox"
          {...register("consent", {
            required: "Consent is required to prepare your enquiry.",
          })}
        />
        <span>
          I agree to share these details with the Foundation through WhatsApp. I
          have read the <Link to="/privacy">privacy information</Link>.
        </span>
      </label>
      {errors.consent && (
        <span className="field-error">{errors.consent.message}</span>
      )}
      <button className="button green" type="submit">
        Prepare WhatsApp enquiry
      </button>
      {draft && (
        <div className="draft-result" role="status">
          <Check />
          <div>
            <h3>Your enquiry is ready to review.</h3>
            <p>
              Nothing has been sent. WhatsApp will open with this message;
              sending is your next step.
            </p>
            <pre>{draft}</pre>
            <a
              className="button green"
              href={whatsappEnquiry(draft)}
              target="_blank"
              rel="noreferrer"
            >
              Review in WhatsApp
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>
        {label} <span aria-hidden="true">*</span>
      </span>
      {children}
      {error && (
        <span className="field-error" role="alert">
          {error.message}
        </span>
      )}
    </label>
  );
}
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    visible && (
      <button
        className="back-top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          })
        }
        aria-label="Back to top"
      >
        <ChevronUp />
      </button>
    )
  );
}

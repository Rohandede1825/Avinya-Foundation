import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Phone,
  MapPin,
  Check,
  Heart,
  Users,
  Building2,
  Handshake,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  FileText,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { whatsappEnquiry } from "../services/enquiries";
import {
  PageHero,
  Heading,
  Reveal,
  ProgrammeCard,
  CTA,
  FAQ,
  Downloads,
  EnquiryForm,
  Icon,
} from "../components/Common";
import { org, programmes, team, values, concepts } from "../data/content";
export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Avinya"
        title="Humanity is where our story begins."
        text="A commitment to healthier families, equal opportunities and stronger communities."
      />
      <section className="section">
        <div className="container about-split">
          <img
            className="rounded portrait"
            src="/assets/sidhart2.webp"
            alt="Siddharth Bhimrao Gaikwad seated at his desk"
          />
          <div>
            <Heading
              eyebrow="Our foundation"
              title="Listening first. Working together. Looking ahead."
            />
            <p>
              Registered in 2022 and based in Karhevadgaon, Taluka Ashti, Beed,
              Avinya Foundation is described in its organisational profile as a
              public charitable trust. Our focus is the well-being, dignity and
              opportunities of underserved, vulnerable and marginalised people.
            </p>
            <p>
              Distance from healthcare, financial hardship, limited awareness
              and educational exclusion often affect families at the same time.
              Our approach connects grassroots engagement, awareness, referrals
              and institutional collaboration.
            </p>
            <p>
              We place particular emphasis on rural and tribal communities,
              women, pregnant mothers, children, adolescents, senior citizens
              and families experiencing social or economic hardship.
            </p>
            <Link className="text-link" to="/team">
              Meet our leadership <span>+</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section soft" id="mission">
        <div className="container">
          <div className="grid two">
            <div className="statement-card">
              <span className="eyebrow">Our mission</span>
              <h2>
                Transforming lives.
                <br />
                Empowering communities.
              </h2>
              <p>
                To improve the quality of life of vulnerable, disadvantaged and
                underserved populations through comprehensive social
                development, community participation, awareness, education,
                healthcare support and sustainable empowerment.
              </p>
            </div>
            <div className="statement-card green-card">
              <span className="eyebrow">Our vision</span>
              <h2>An inclusive, empowered and sustainable India.</h2>
              <p>
                A society where every individual, regardless of gender, caste,
                economic background, geography or social circumstances, has
                equal opportunities to live a healthy, educated, independent and
                dignified life.
              </p>
            </div>
          </div>
          <div className="values">
            <Heading
              eyebrow="What guides us"
              title="Values we bring to every relationship."
            />
            <div className="value-list">
              {values.map((v) => (
                <span key={v}>
                  <Check size={16} />
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading
            eyebrow="Our journey"
            title="Rooted locally. Looking towards lasting change."
          />
          <div className="timeline">
            <div>
              <strong>2022</strong>
              <h3>Registration</h3>
              <p>
                Registration year supplied by the Foundation. Registered office
                in Karhevadgaon, Ashti, Beed.
              </p>
            </div>
            <div>
              <strong>Our stated focus</strong>
              <h3>Grassroots engagement</h3>
              <p>
                Rural healthcare, women’s and maternal health, education, tribal
                welfare and community support, particularly in Ashti and
                Jamkhed.
              </p>
            </div>
            <div>
              <strong>Looking ahead</strong>
              <h3>Responsible growth</h3>
              <p>
                Developing programme concepts, strengthening documentation and
                building partnerships across Maharashtra and beyond.
              </p>
            </div>
          </div>
          <Downloads />
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <Heading
            eyebrow="A shared responsibility"
            title="Partnerships built on clarity and care."
          />
          <div className="grid three">
            <article className="info-card">
              <h3>Reported collaboration</h3>
              <p>
                The profile identifies engagement with Ridhima Foundation in
                Delhi and Northern India and Manas Foundation in Jalgaon and
                Nandurbar. Specific projects and formal arrangements require
                supporting joint records.
              </p>
            </article>
            <article className="info-card">
              <h3>Community health learning</h3>
              <p>
                The profile references community-health principles associated
                with CRHP, Jamkhed. This is a learning reference and does not
                imply a formal partnership or endorsement.
              </p>
            </article>
            <article className="info-card">
              <h3>Partnership principles</h3>
              <p>
                Agreed roles, written arrangements, safeguarding, beneficiary
                consent, transparent resource use and clear monitoring and
                reporting.
              </p>
            </article>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Team() {
  return (
    <>
      <PageHero
        eyebrow="Our leadership"
        title="People united by a shared purpose."
        text="Leadership, coordination and community participation at the heart of Avinya Foundation."
      />
      <section className="section">
        <div className="container">
          <div className="president-feature">
            <img src="/assets/sidharth1.webp" alt={team[0].name} />
            <div>
              <span className="eyebrow">President’s commitment</span>
              <h2>{team[0].name}</h2>
              <span className="role">President & Chief Executive Officer</span>
              <blockquote>
                “I do not see social work as an obligation; I see it as a
                responsibility towards humanity.”
              </blockquote>
              <p>{team[0].vision}</p>
              <p>
                We aspire to create opportunities for people to become educated,
                empowered, healthy and self-reliant. Our purpose is shaped by
                dignity, honesty, transparency and collective commitment.
              </p>
              <Link to="/reports" className="text-link">
                Read the full mission & vision <span>+</span>
              </Link>
            </div>
          </div>
          <div className="grid two team-grid">
            {team.slice(1).map((t) => (
              <Reveal key={t.name} className="team-card">
                <span className="initials">
                  {t.name
                    .replace(/^(Mr\.|Dr\.|Prof\.) /, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </span>
                <span className="eyebrow">{t.role}</span>
                <h3>{t.name}</h3>
                <h4>Vision & responsibilities</h4>
                <p>{t.vision}</p>
                <div className="focus">
                  <strong>Key focus</strong>
                  <p>{t.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Programmes() {
  const [category, setCategory] = useState("All");
  return (
    <>
      <PageHero
        eyebrow="Our programmes"
        title="Care that sees the whole community."
        text="Connected priorities in health, education, empowerment and social welfare. Activities depend on local needs, resources and appropriate partnerships."
      />
      <section className="section">
        <div className="container">
          <div className="filters" aria-label="Filter focus areas">
            {[
              "All",
              "Health",
              "Education",
              "Empowerment",
              "Community",
              "Environment",
            ].map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid three">
            {programmes
              .filter((p) => category === "All" || p.category === category)
              .map((p) => (
                <ProgrammeCard key={p.slug} programme={p} />
              ))}
          </div>
          <p className="source-note">
            These are documented areas of work and institutional priorities.
            Listing a focus area does not imply that every activity has been
            implemented.
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function ProgrammeDetail() {
  const { slug } = useParams();
  const p = programmes.find((p) => p.slug === slug);
  if (!p) return <NotFound />;
  return (
    <>
      <PageHero eyebrow="Our programmes" title={p.name} text={p.short} />
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="icon-box large">
              <Icon name={p.icon} size={38} />
            </span>
            {p.slug === "community-health" && (
              <figure className="programme-photo">
                <img
                  src="/assets/health.webp"
                  alt="Illustrative community health awareness discussion in rural India"
                />
                <figcaption>
                  AI-generated illustration · not an actual Foundation activity
                </figcaption>
              </figure>
            )}
            <h2>Why this matters</h2>
            <p className="lead">{p.summary}</p>
            <h3>Our objective</h3>
            <p>{p.goal}</p>
            <h3>Activities & priorities</h3>
            <ul className="check-list">
              {p.activities.map((a) => (
                <li key={a}>
                  <Check size={18} />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {p.note && (
              <div className="notice">
                <strong>Programme context</strong>
                <p>{p.note}</p>
              </div>
            )}
            <h3>Measuring progress responsibly</h3>
            <p>
              No verified programme totals or beneficiary stories have been
              supplied for publication. Our approach prioritises need
              identification, documentation, participant consent, monitoring and
              review.
            </p>
            <Link className="text-link" to="/programmes">
              Browse all focus areas <span>+</span>
            </Link>
          </div>
          <aside>
            <h3>Help move this work forward.</h3>
            <p>
              Contribute your time, professional skills or institutional
              support.
            </p>
            <Link className="button green" to="/get-involved">
              Get involved
            </Link>
            <Link className="button outline" to="/donate">
              Discuss a contribution
            </Link>
            <hr />
            <strong>Programme status</strong>
            <p>
              Documented focus area. Confirm current activities and
              participation opportunities with the Foundation.
            </p>
            <a href="tel:+917709909735">
              <Phone size={17} />
              {org.phoneDisplay}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
export function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Accountability is part of the work."
        text="A clear view of our geographical focus, reported engagement and how we intend to document progress."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            <FileText />
            <div>
              <h3>Our reporting position</h3>
              <p>
                Verified beneficiary totals, completed-project records and
                annual impact reports have not been supplied. We publish our
                focus and approach without presenting proposed work as achieved
                impact.
              </p>
            </div>
          </div>
          <Heading
            eyebrow="Where we focus"
            title="Local understanding. Meaningful connections."
          />
          <div className="grid two">
            {[
              [
                "Ashti · Beed",
                "Registered office and stated rural focus: health awareness, maternal care, education, community mobilisation and social welfare.",
              ],
              [
                "Jamkhed · Ahilyanagar",
                "Rural healthcare and proposed research on cancer treatment-seeking behaviour and barriers to early diagnosis.",
              ],
              [
                "Jalgaon & Nandurbar",
                "Reported project-level engagement with Manas Foundation in tribal support, education, women’s empowerment and health awareness.",
              ],
              [
                "Pune, Delhi & Northern India",
                "Broader development aspirations and reported collaborative engagement, including Ridhima Foundation. Specific initiatives require project documentation.",
              ],
            ].map(([t, d]) => (
              <div className="info-card" key={t}>
                <MapPin />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <Heading
            eyebrow="From listening to learning"
            title="Our community programme cycle."
          />
          <div className="process">
            {[
              ["Listen", "Identify community needs and understand barriers."],
              ["Plan", "Agree activities, resources, roles and safeguards."],
              [
                "Connect",
                "Coordinate with qualified providers and appropriate institutions.",
              ],
              ["Document", "Keep records, protect privacy and obtain consent."],
              ["Review", "Monitor outcomes, learn and improve future support."],
            ].map(([t, d]) => (
              <article key={t}>
                <span className="process-dot" />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <Link className="button green" to="/reports">
            Read our source documents
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Campaigns() {
  const [filter, setFilter] = useState("Proposed");
  return (
    <>
      <PageHero
        eyebrow="Campaigns & events"
        title="Good ideas grow through shared effort."
        text="Explore proposed initiatives and speak with the team about opportunities to contribute."
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            {["Proposed", "Upcoming events", "Completed"].map((f) => (
              <button
                key={f}
                className={filter === f ? "active" : ""}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          {filter === "Proposed" ? (
            <>
              <p className="source-note">
                Programme concepts from the organisational profile. No launch
                dates, fundraising targets or confirmed events have been
                supplied.
              </p>
              <div className="grid three">
                {concepts.map((c) => (
                  <article className="initiative-card" key={c.name}>
                    <span className="concept-label">Proposed initiative</span>
                    <h3>{c.name}</h3>
                    <p>{c.text}</p>
                    <Link className="text-link" to={"/programmes/" + c.slug}>
                      Explore the purpose <span>+</span>
                    </Link>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Heart size={36} />
              <h2>
                {filter === "Completed"
                  ? "Documented updates will appear here."
                  : "Our next gathering starts with a conversation."}
              </h2>
              <p>
                {filter === "Completed"
                  ? "Completed campaign records have not been supplied for publication."
                  : "No upcoming event dates or locations have been confirmed for publication."}
              </p>
              <Link to="/contact" className="button green">
                Ask the Foundation
              </Link>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
const gallery = [
  {
    src: "/assets/sidharth1.webp",
    title: "Siddharth Bhimrao Gaikwad",
    category: "Leadership",
    caption: "President & CEO · supplied organisational portrait",
  },
  {
    src: "/assets/education.webp",
    title: "Learning opens possibilities",
    category: "Illustrative",
    caption: "AI-generated illustration · not an actual Foundation activity",
  },
  {
    src: "/assets/sidhart2.webp",
    title: "A commitment to social transformation",
    category: "Leadership",
    caption: "President & CEO · supplied organisational portrait",
  },
  {
    src: "/assets/health.webp",
    title: "Health begins with awareness",
    category: "Illustrative",
    caption: "AI-generated illustration · not an actual Foundation activity",
  },
  {
    src: "/assets/logo.webp",
    title: "The Avinya identity",
    category: "Brand",
    caption: "Official logo supplied by the Foundation",
  },
];
export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);
  const close = useRef(null);
  const trigger = useRef(null);
  const dialog = useRef(null);
  const items = gallery.filter(
    (i) => filter === "All" || i.category === filter,
  );
  useEffect(() => {
    if (index === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const fn = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + items.length) % items.length);
      if (e.key === "Tab") {
        const els = [...dialog.current.querySelectorAll("button")];
        if (e.shiftKey && document.activeElement === els[0]) {
          e.preventDefault();
          els.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === els.at(-1)) {
          e.preventDefault();
          els[0].focus();
        }
      }
    };
    document.addEventListener("keydown", fn);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", fn);
      trigger.current?.focus();
    };
  }, [index, items.length]);
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The people and purpose behind Avinya."
        text="Supplied leadership portraits and brand assets, alongside clearly identified illustrative imagery."
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            {["All", "Leadership", "Illustrative", "Brand"].map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                className={filter === f ? "active" : ""}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {items.map((g, i) => (
              <button
                className="gallery-item"
                key={g.src}
                onClick={(e) => {
                  trigger.current = e.currentTarget;
                  setIndex(i);
                }}
              >
                <img src={g.src} alt={g.title} loading="lazy" />
                <span className="gallery-zoom">
                  <ZoomIn />
                </span>
                <span className="gallery-caption">
                  <strong>{g.title}</strong>
                  <small>{g.caption}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {index !== null && (
        <div
          ref={dialog}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[index].title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIndex(null);
          }}
        >
          <button
            ref={close}
            className="lightbox-close"
            onClick={() => setIndex(null)}
            aria-label="Close image"
          >
            <X />
          </button>
          <button
            onClick={() => setIndex((index - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>
          <figure>
            <img src={items[index].src} alt={items[index].title} />
            <figcaption>
              {items[index].title}
              <small>{items[index].caption}</small>
            </figcaption>
          </figure>
          <button
            onClick={() => setIndex((index + 1) % items.length)}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
export function GetInvolved() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Your time. Your skills. Our shared future."
        text="There are many ways to stand with communities. Let’s find a meaningful way for you to contribute."
      />
      <section className="section">
        <div className="container">
          <div className="grid three">
            {[
              [
                Users,
                "Volunteer your skills",
                "Support awareness, educational outreach, documentation, community coordination and planning.",
              ],
              [
                Building2,
                "Institutional & CSR collaboration",
                "Discuss clearly defined programmes, technical support, resources and accountable partnerships.",
              ],
              [
                Handshake,
                "Community participation",
                "Help identify local needs, connect appropriate services and encourage inclusive participation.",
              ],
            ].map(([I, t, d]) => (
              <article className="info-card" key={t}>
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="form-layout">
            <div>
              <Heading
                eyebrow="Bring your purpose"
                title="A meaningful contribution starts here."
              />
              <p>
                We welcome healthcare professionals, educators, students, social
                workers, community leaders and people willing to help.
              </p>
              <p>
                Opportunities depend on current needs and resources. Internship
                placements and fundraising arrangements must be confirmed
                directly; no open placement is assumed.
              </p>
              <div className="notice">
                <p>
                  Volunteer roles require appropriate orientation,
                  confidentiality, consent and safeguarding. Qualified
                  professionals provide medical and specialised services.
                </p>
              </div>
            </div>
            <EnquiryForm kind="Volunteer" />
          </div>
        </div>
      </section>
    </>
  );
}
export function Donate() {
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState("");
  const [draft, setDraft] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const chosen = amount === "custom" ? Number(custom) : amount;
  return (
    <>
      <PageHero
        eyebrow="Support Avinya"
        title="Make compassion part of your everyday."
        text="Support community-focused health, education and welfare initiatives through a responsibly arranged contribution."
      />
      <section className="section">
        <div className="container form-layout donate-layout">
          <div>
            <Heading
              eyebrow="Give with confidence"
              title="A contribution begins with clarity."
            />
            <p>
              Discuss the purpose of your support, current needs and official
              payment arrangements with the Foundation.
            </p>
            <ul className="check-list">
              <li>
                <Check />
                Confirm official payment details directly.
              </li>
              <li>
                <Check />
                Ask how funds will be used and documented.
              </li>
              <li>
                <Check />
                Request receipt and reporting arrangements.
              </li>
            </ul>
            <div className="notice">
              <strong>Online payments are not enabled.</strong>
              <p>
                Bank details, payment credentials and tax exemption certificates
                have not been supplied. No payment will be processed on this
                website. Recurring contributions require a separately confirmed
                arrangement.
              </p>
            </div>
            <a className="text-link" href="tel:+917709909735">
              Call {org.phoneDisplay}
            </a>
          </div>
          <form
            className="enquiry-form"
            onSubmit={handleSubmit((data) => {
              if (chosen >= 1)
                setDraft(
                  `Hello Avinya Foundation, I would like to discuss a one-time contribution of ₹${chosen}.\nName: ${data.name}\nEmail: ${data.email}\nPurpose: ${data.purpose}\nPlease share your official donation channel and receipt arrangements.`,
                );
            })}
            noValidate
          >
            <h2>Plan a contribution</h2>
            <p>
              Choose an intended amount to prepare an enquiry. No beneficiary
              equivalence is assumed.
            </p>
            <div className="amount-options">
              {[500, 1000, 2500, 5000].map((a) => (
                <button
                  type="button"
                  key={a}
                  className={amount === a ? "active" : ""}
                  aria-pressed={amount === a}
                  onClick={() => {
                    setAmount(a);
                    setDraft(null);
                  }}
                >
                  ₹{a.toLocaleString("en-IN")}
                </button>
              ))}
              <button
                type="button"
                className={amount === "custom" ? "active" : ""}
                onClick={() => {
                  setAmount("custom");
                  setDraft(null);
                }}
              >
                Custom
              </button>
            </div>
            {amount === "custom" && (
              <label className="field">
                Custom amount (INR)
                <input
                  type="number"
                  min="1"
                  required
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                />
                {chosen < 1 && (
                  <span className="field-error">
                    Enter an amount of at least ₹1.
                  </span>
                )}
              </label>
            )}
            <label className="field">
              Your name
              <input
                autoComplete="name"
                {...register("name", { required: true })}
              />
              {errors.name && (
                <span className="field-error">Please enter your name.</span>
              )}
            </label>
            <label className="field">
              Email address
              <input
                type="email"
                autoComplete="email"
                {...register("email", {
                  required: true,
                  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                })}
              />
              {errors.email && (
                <span className="field-error">
                  Enter a valid email address.
                </span>
              )}
            </label>
            <label className="field">
              Donation purpose
              <select {...register("purpose")}>
                {[
                  "Where most needed",
                  "Healthcare awareness",
                  "Education",
                  "Women’s empowerment",
                  "Community welfare",
                ].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                {...register("consent", { required: true })}
              />
              <span>
                I understand this is an enquiry, and agree to share my details
                with the Foundation through WhatsApp.
              </span>
            </label>
            {errors.consent && (
              <span className="field-error">
                Please confirm before preparing your enquiry.
              </span>
            )}
            <button
              type="submit"
              className="button orange"
              disabled={!(chosen >= 1)}
            >
              <Heart size={17} />
              Prepare donation enquiry
            </button>
            {draft && (
              <div className="draft-result" role="status">
                <div>
                  <strong>
                    Your enquiry is prepared. No donation has been made.
                  </strong>
                  <pre>{draft}</pre>
                  <a
                    className="button green"
                    target="_blank"
                    rel="noreferrer"
                    href={whatsappEnquiry(draft)}
                  >
                    Review in WhatsApp
                  </a>
                </div>
              </div>
            )}
            <Link className="text-link" to="/donation-policy">
              Donation policy status
            </Link>
          </form>
        </div>
      </section>
      <section className="section soft">
        <div className="container narrow">
          <Heading
            eyebrow="Donation questions"
            title="Clear information, before you give."
          />
          <FAQ />
        </div>
      </section>
    </>
  );
}
export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s turn a conversation into possibility."
        text="For volunteering, partnerships, community enquiries and contribution arrangements, reach out to the Foundation."
      />
      <section className="section">
        <div className="container form-layout">
          <div>
            <Heading
              eyebrow="We’re here to connect"
              title="Rooted in our community."
            />
            <div className="contact-detail">
              <MapPin />
              <div>
                <h3>Registered office</h3>
                <p>{org.address}</p>
                <a
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(org.address)
                  }
                >
                  Find the registered locality on Google Maps
                </a>
                <small>
                  The locality is supplied; an exact office map pin is not
                  confirmed.
                </small>
              </div>
            </div>
            <div className="contact-detail">
              <Phone />
              <div>
                <h3>Call the Foundation</h3>
                <a href="tel:+917709909735">{org.phoneDisplay}</a>
              </div>
            </div>
            <div className="notice">
              <p>
                Official email, social media URLs and office hours have not been
                supplied. Please call to arrange a visit.
              </p>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
export function Reports() {
  return (
    <>
      <PageHero
        eyebrow="Reports & transparency"
        title="Trust grows through open information."
        text="Read the supplied organisational documents and understand what is available for public review."
      />
      <section className="section">
        <div className="container">
          <Downloads />
          <div className="grid two spaced">
            <div className="info-card">
              <h3>Registration details</h3>
              <dl>
                <dt>Organisation</dt>
                <dd>Avinya Foundation</dd>
                <dt>Registration year</dt>
                <dd>2022 · supplied by the Foundation</dd>
                <dt>Organisation type</dt>
                <dd>Public charitable trust · as described in the profile</dd>
                <dt>Registered office</dt>
                <dd>{org.address}</dd>
              </dl>
            </div>
            <div className="info-card">
              <h3>Document availability</h3>
              <p>
                A registration certificate, registration number, audited
                accounts, annual reports and tax exemption approvals have not
                been supplied.
              </p>
              <p>
                The profile and mission document are organisational
                introductions; they are not substitutes for legal certificates
                or audited impact reports.
              </p>
              <Link to="/contact" className="text-link">
                Request current documentation <span>+</span>
              </Link>
            </div>
          </div>
          <Heading
            eyebrow="Our governance approach"
            title="Responsibility in every step."
          />
          <div className="grid three">
            {[
              [
                "Financial accountability",
                "Budgeting, expenditure records, accurate reporting and transparent resource use.",
              ],
              [
                "Dignity & confidentiality",
                "Fair need identification, consent for images and stories, safeguarding and beneficiary privacy.",
              ],
              [
                "Documentation & review",
                "Official records, correspondence, reporting, clear responsibilities and appropriate monitoring.",
              ],
            ].map(([t, d]) => (
              <article className="info-card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function News() {
  return (
    <>
      <PageHero
        eyebrow="News & updates"
        title="Keeping our community informed."
        text="Source documents and programme planning updates from Avinya Foundation."
      />
      <section className="section">
        <div className="container">
          <article className="news-feature">
            <span className="eyebrow">From our source documents</span>
            <h2>Our purpose, priorities and institutional commitment.</h2>
            <p>
              The organisational profile and mission statement introduce the
              Foundation’s focus on health, education, women’s empowerment,
              tribal welfare and dignity across generations.
            </p>
            <p>
              No dated news releases or event reports have been supplied. Future
              updates should be supported by confirmed activity records.
            </p>
            <Link to="/reports" className="button green">
              Explore the documents
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
export function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="A clearer path to getting involved."
        text="Practical information about our work, volunteering, contributions and transparency."
      />
      <section className="section">
        <div className="container narrow">
          <FAQ />
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Policy({ type }) {
  const data = {
    privacy: {
      title: "Privacy information",
      text: "Website behaviour and draft privacy information for organisational review.",
      sections: [
        [
          "How this website works",
          "This frontend does not send form entries to a Foundation database. Details remain in page memory while you review them. Selecting “Review in WhatsApp” passes those details to that external service through a link. You decide whether to send the message.",
        ],
        [
          "External services",
          "WhatsApp and Google Maps apply their own terms and privacy practices. This site includes no analytics, advertising trackers or newsletter database. Hosting services may retain ordinary technical access logs under their own policies.",
        ],
        [
          "Your choices",
          "Avoid entering sensitive health, financial or identification details in an enquiry. Call the Foundation to discuss appropriate ways to share confidential information.",
        ],
        [
          "Organisational approval needed",
          "The Foundation must confirm its privacy contact, data retention periods, handling of received enquiries and privacy-request process before adopting a formal policy.",
        ],
      ],
    },
    terms: {
      title: "Terms of use",
      text: "Draft terms awaiting organisational approval.",
      sections: [
        [
          "Website information",
          "Content follows the supplied profile, mission statement and latest Foundation details. Programme concepts and priorities are distinguished from completed work.",
        ],
        [
          "Participation and services",
          "Participation, assistance and partnerships depend on availability, eligibility and Foundation confirmation. This website does not provide medical diagnosis or treatment. Qualified professionals and authorised institutions provide medical services.",
        ],
        [
          "External links and contributions",
          "External services have their own terms. This website processes no payments and guarantees no placements or assistance. Confirm arrangements directly.",
        ],
        [
          "Organisational approval needed",
          "These draft terms are not represented as adopted legal terms. Final terms require Foundation approval and appropriate review.",
        ],
      ],
    },
    donation: {
      title: "Donation & refund policy",
      text: "Policy status and draft guidance for organisational review.",
      sections: [
        [
          "Current payment status",
          "Online payment processing is not enabled. The donation form prepares an enquiry only. No bank account, UPI identifier, gateway credential or payment confirmation is provided.",
        ],
        [
          "Before contributing",
          "Confirm the official recipient, purpose, receipt arrangements and restrictions at +91 77099 09735. Tax exemption eligibility is not claimed.",
        ],
        [
          "Refunds and recurring donations",
          "An approved refund process, cancellation terms, processing time and recurring mandate have not been supplied. Request written terms before paying through a separately confirmed channel.",
        ],
        [
          "Organisational approval needed",
          "The final donation and refund policy requires approval, verified payment arrangements and a documented donor-enquiry process. No refund entitlement or timeline is assumed.",
        ],
      ],
    },
  }[type];
  return (
    <>
      <PageHero
        eyebrow="Policy information"
        title={data.title}
        text={data.text}
      />
      <section className="section">
        <div className="container narrow policy">
          <div className="notice">
            <strong>Draft · requires Foundation approval</strong>
            <p>
              This explains current website behaviour and policy gaps. It is not
              an approved organisational legal policy.
            </p>
          </div>
          {data.sections.map(([t, d]) => (
            <section key={t}>
              <h2>{t}</h2>
              <p>{d}</p>
            </section>
          ))}
          <Link to="/contact" className="button green">
            Contact the Foundation
          </Link>
        </div>
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <span className="eyebrow">404 · Page not found</span>
        <h1>Let’s find your way back.</h1>
        <p>The page you’re looking for isn’t available.</p>
        <Link className="button green" to="/">
          Return home
        </Link>
      </div>
    </section>
  );
}

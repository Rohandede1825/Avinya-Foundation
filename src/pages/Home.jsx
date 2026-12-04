import { Link } from "react-router-dom";
import {
  Heart,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sprout,
  Quote,
  CalendarDays,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Heading, Reveal, ProgrammeCard, CTA, FAQ } from "../components/Common";
import { programmes, org, concepts } from "../data/content";
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-image">
          <img
            src="/assets/education.webp"
            alt="Illustrative scene of a community educator learning with children in rural Maharashtra"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="hero-kicker">
            <span />
            Together, we make change possible
          </span>
          <h1>
            Humanity at heart.
            <br />
            Hope in <em>action.</em>
          </h1>
          <p>
            Opening doors to health, education and dignity. Standing beside
            communities to build a more equal, compassionate future.
          </p>
          <div className="button-row">
            <Link to="/get-involved" className="button orange">
              Be part of the change
            </Link>
            <Link to="/programmes" className="button outline light">
              Explore our work
            </Link>
          </div>
          <div className="hero-location">
            <MapPin size={16} />
            Rooted in Maharashtra, India
          </div>
        </div>
        <span className="image-caption">
          AI-generated illustration · not an actual Foundation activity
        </span>
        <div className="hero-bottom">
          <span>HUMANITY</span>
          <span>HEALTH</span>
          <span>EDUCATION</span>
          <span>SOCIAL TRANSFORMATION</span>
        </div>
      </section>
      <section className="intro-strip">
        <div className="container">
          <span>
            <CalendarDays />
            Registered in 2022
          </span>
          <span>
            <MapPin />
            Karhevadgaon, Beed
          </span>
          <span>
            <HeartHandshake />
            Community-centred purpose
          </span>
        </div>
      </section>
      <section className="section">
        <div className="container about-split">
          <Reveal className="photo-composition">
            <img
              src="/assets/sidharth1.webp"
              alt="Siddharth Bhimrao Gaikwad, President and CEO of Avinya Foundation"
              loading="lazy"
            />
            <div className="photo-note">
              <Sprout />
              <strong>
                Small actions.
                <br />
                Lasting possibilities.
              </strong>
            </div>
          </Reveal>
          <Reveal>
            <Heading
              eyebrow="The heart of Avinya"
              title="A commitment to people. A purpose that brings us together."
            />
            <p>
              Avinya Foundation is a community-oriented charitable organisation
              working towards better health, education and social well-being for
              underserved and vulnerable people.
            </p>
            <p>
              We believe these needs are connected. A healthier mother, a child
              who stays in school and an elder who feels supported all
              strengthen the same community.
            </p>
            <blockquote>
              “We may not be able to change the entire world in one day, but we
              can change someone’s entire world through one meaningful action.”
            </blockquote>
            <div className="signature">
              <strong>Siddharth Bhimrao Gaikwad</strong>
              <span>President & CEO</span>
            </div>
            <Link className="text-link" to="/about">
              Discover our story <span>+</span>
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="heading-row">
            <Heading
              eyebrow="Where compassion meets action"
              title="Different needs. One shared humanity."
            >
              Our focus areas connect immediate support with opportunities for
              long-term community development.
            </Heading>
            <Link to="/programmes" className="button outline">
              All focus areas
            </Link>
          </div>
          <div className="grid three">
            {[
              programmes[0],
              programmes[3],
              programmes[1],
              programmes[4],
              programmes[5],
              programmes[6],
            ].map((p) => (
              <ProgrammeCard key={p.slug} programme={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section mission-section">
        <div className="container">
          <div className="grid two">
            <Reveal>
              <span className="eyebrow">Our guiding purpose</span>
              <h2>
                Opportunity should
                <br />
                belong to <em>everyone.</em>
              </h2>
              <p>{org.tagline}</p>
              <Link to="/about#mission" className="button outline light">
                Our mission & vision
              </Link>
            </Reveal>
            <div className="mission-statements">
              <div>
                <Heart />
                <h3>Our mission</h3>
                <p>
                  Improve the quality of life of vulnerable communities through
                  healthcare awareness, education, participation and sustainable
                  empowerment.
                </p>
              </div>
              <div>
                <Sprout />
                <h3>Our vision</h3>
                <p>
                  An inclusive society where everyone can live a healthy,
                  educated, independent and dignified life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="heading-row">
            <Heading
              eyebrow="Ideas with a purpose"
              title="Building the next chapter, together."
            >
              Proposed programme concepts from the Foundation’s organisational
              profile. Implementation depends on resources, partnerships and
              local needs.
            </Heading>
            <Link to="/campaigns" className="text-link">
              Explore initiatives <span>+</span>
            </Link>
          </div>
          <Swiper
            modules={[A11y, Pagination, Keyboard]}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              700: { slidesPerView: 2 },
              1050: { slidesPerView: 3 },
            }}
          >
            {concepts.map((c, i) => (
              <SwiperSlide key={c.name}>
                <article className="initiative-card">
                  <span className="concept-label">Proposed initiative</span>
                  <div className={"initiative-art art-" + i}>
                    <Sprout size={60} strokeWidth={1} />
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <Link to={"/programmes/" + c.slug} className="text-link">
                    Read the focus <span>+</span>
                  </Link>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      <section className="section soft">
        <div className="container impact-split">
          <div>
            <Heading
              eyebrow="Trust begins with openness"
              title="Meaningful change deserves honest reporting."
            />
            <p>
              Our documents set out our purpose, reported engagement and plans.
              We distinguish those plans from completed activities and publish
              no unverified beneficiary totals.
            </p>
            <div className="trust-points">
              <span>
                <ShieldCheck />
                Transparent use of resources
              </span>
              <span>
                <HeartHandshake />
                Dignity and community participation
              </span>
              <span>
                <MapPin />A rural Maharashtra focus
              </span>
            </div>
            <Link to="/impact" className="button green">
              Our approach to impact
            </Link>
          </div>
          <div className="impact-editorial">
            <Quote size={40} />
            <h3>
              A healthy woman builds a healthier family. An educated child
              strengthens society. An empowered community creates lasting
              change.
            </h3>
            <span>Our guiding belief</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container home-editorial">
          <div>
            <Heading eyebrow="A glimpse of our purpose" title="Care starts with a conversation." />
            <Link to="/gallery" className="editorial-photo">
              <img src="/assets/health.webp" alt="Illustrative rural community health awareness discussion" loading="lazy" />
              <span>AI-generated illustration · not an actual Foundation activity</span>
            </Link>
            <Link to="/gallery" className="text-link">Explore the gallery <span>+</span></Link>
          </div>
          <article className="editorial-update">
            <span className="eyebrow">From the Foundation</span>
            <h2>Get to know the purpose behind the work.</h2>
            <p>Our organisational profile and mission statement bring together the Foundation’s priorities, the President’s commitment and our approach to responsible community development.</p>
            <p>Read the source documents and explore our current information. Confirmed activity and event updates will be added as records become available.</p>
            <Link to="/news" className="button green">News & Foundation updates</Link>
            <Link to="/reports" className="text-link">Read the documents <span>+</span></Link>
          </article>
        </div>
      </section>
      <section className="section soft">
        <div className="container faq-split">
          <Heading
            eyebrow="A few things you may be wondering"
            title="Let’s make it clear."
          >
            Learn how to connect, contribute and understand our work.
          </Heading>
          <FAQ limit={4} />
        </div>
      </section>
      <CTA />
    </>
  );
}

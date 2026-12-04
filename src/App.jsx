import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer, BackToTop } from "./components/Common";
import { programmes } from "./data/content";
const Home = lazy(() => import("./pages/Home"));
const page = (name) =>
  lazy(() =>
    import("./pages/Pages").then((module) => ({ default: module[name] })),
  );
const About = page("About"),
  Team = page("Team"),
  Programmes = page("Programmes"),
  ProgrammeDetail = page("ProgrammeDetail"),
  Impact = page("Impact"),
  Campaigns = page("Campaigns"),
  Gallery = page("Gallery"),
  GetInvolved = page("GetInvolved"),
  Donate = page("Donate"),
  Contact = page("Contact"),
  Reports = page("Reports"),
  News = page("News"),
  FAQPage = page("FAQPage"),
  Policy = page("Policy"),
  NotFound = page("NotFound");
const titles = {
  "/": "Together for Humanity",
  "/about": "About us",
  "/team": "Our leadership",
  "/programmes": "Our programmes",
  "/impact": "Our impact",
  "/campaigns": "Campaigns & events",
  "/gallery": "Gallery",
  "/get-involved": "Get involved",
  "/donate": "Support our work",
  "/contact": "Contact us",
  "/reports": "Reports & transparency",
  "/news": "News & updates",
  "/faq": "Frequently asked questions",
  "/privacy": "Privacy information",
  "/terms": "Terms of use",
  "/donation-policy": "Donation & refund policy",
};
function SEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const programme = programmes.find(p => pathname === '/programmes/' + p.slug);
    const title =
      (titles[pathname] || programme?.name || 'Page not found') +
      " | Avinya Foundation";
    document.title = title;
    document.querySelector('meta[property="og:title"]').content = title;
    const description =
      pathname === "/"
        ? "Together for Humanity, Health, Education and Social Transformation. Avinya Foundation, registered in 2022 in Karhevadgaon, Ashti, Beed."
        : programme?.summary || `${titles[pathname] || "Page not found"} at Avinya Foundation. Community-centred healthcare awareness, education and social welfare in Maharashtra.`;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content =
      description;
    const origin = 'https://avinya-foundation-community.opalescentdaffodil1.chatgpt.site';
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = origin + pathname;
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) { ogUrl = document.createElement('meta'); ogUrl.setAttribute('property','og:url'); document.head.appendChild(ogUrl); }
    ogUrl.content = origin + pathname;
  }, [pathname]);
  return null;
}
export default function App() {
  return (
    <>
      <SEO />
      <Header />
      <main id="main">
        <Suspense
          fallback={
            <div className="loading" role="status">
              Loading Avinya Foundation…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/programmes" element={<Programmes />} />
            <Route path="/programmes/:slug" element={<ProgrammeDetail />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/news" element={<News />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacy" element={<Policy type="privacy" />} />
            <Route path="/terms" element={<Policy type="terms" />} />
            <Route
              path="/donation-policy"
              element={<Policy type="donation" />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

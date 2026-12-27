import SiteHeader from "../components/SiteHeader";
import FeatureGrid from "../components/FeatureGrid";
import Pricing from "../components/Pricing";
import SiteFooter from "../components/SiteFooter";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="hero">
        <h1>Notes that stay out of your way.</h1>
        <p>
          Harbor Notes is a small notebook for teams that write things down and
          want to find them again later.
        </p>
        <a className="button" href="#pricing">
          See pricing
        </a>
      </section>

      <h2 className="section-title">What you get</h2>
      <FeatureGrid />

      <h2 className="section-title">Pricing</h2>
      <Pricing />

      <section id="faq">
        <h2 className="section-title">FAQ</h2>
        <div className="card">
          <h3>Is there a free plan?</h3>
          <p>Yes — the Solo plan is free and includes local export.</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

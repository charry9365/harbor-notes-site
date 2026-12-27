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
        <details className="faq-item">
          <summary>Is there a free plan?</summary>
          <div className="faq-body">Yes — the Solo plan is free forever and includes local export.</div>
        </details>
        <details className="faq-item">
          <summary>How does billing work?</summary>
          <div className="faq-body">
            Team plans are billed monthly or annually. You are charged per seat at the start of each
            billing period. Annual plans receive a 20% discount compared to monthly billing.
          </div>
        </details>
        <details className="faq-item">
          <summary>Can I export my data?</summary>
          <div className="faq-body">
            Yes. You can export all your notebooks as Markdown files or a single ZIP archive at any
            time from Settings → Export. Your data is always yours.
          </div>
        </details>
        <details className="faq-item">
          <summary>How do I cancel my plan?</summary>
          <div className="faq-body">
            You can cancel at any time from Settings → Billing. Your account stays active until the
            end of the current billing period, and you will not be charged again after that.
          </div>
        </details>
      </section>

      <SiteFooter />
    </main>
  );
}

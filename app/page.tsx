import Navbar from "@/components/Navbar";
import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="hero">
          <div className="badge">PropTech • Investment Network • Managed Property Services</div>
          <h1>The property investment network for finding, analysing, and managing high-potential deals.</h1>
          <p className="lead">
            PropX connects investors, properties, contractors, and managed services in one platform —
            combining smart discovery, location intelligence, and end-to-end property lifecycle support.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link className="button primary" href="/marketplace">Explore Demo Marketplace</Link>
            <Link className="button" href="/dashboard">Open Dashboard</Link>
          </div>
        </section>

        <section id="model" className="section">
          <div className="grid grid-3">
            <ServiceCard title="Property Discovery" description="Search investment-ready opportunities by location, price, expected yield, strategy, and renovation potential." />
            <ServiceCard title="Investor Network" description="Build a LinkedIn-style property network where investors, contractors, and advisors can connect around opportunities." />
            <ServiceCard title="Managed Investment Service" description="PropX can support buy-on-behalf, legal coordination, refurbishment, rental setup, and ongoing maintenance." />
          </div>
        </section>

        <section className="section">
          <div className="card">
            <h2 style={{ marginTop: 0 }}>Founder vision</h2>
            <p className="muted" style={{ lineHeight: 1.7 }}>
              PropX is built to reduce friction in property investment by combining marketplace discovery,
              trusted service providers, AI matching, and location intelligence. The long-term vision is a global
              property ecosystem where users can move from search to acquisition, refurbishment, rental, and management
              through one digital platform.
            </p>
          </div>
        </section>

        <div className="footer">Built as a GitHub-ready MVP foundation for a scalable PropTech platform.</div>
      </main>
    </>
  );
}

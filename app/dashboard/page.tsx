import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import ServiceCard from "@/components/ServiceCard";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="section">
          <div className="badge">Investor Dashboard</div>
          <h1 style={{ fontSize: 42 }}>Portfolio intelligence</h1>
          <p className="lead">A demo control centre for saved deals, managed services, contractor matching, and investment pipeline tracking.</p>
        </section>

        <section className="section">
          <div className="grid grid-3">
            <StatCard title="Saved Opportunities" value="12" subtitle="Deals shortlisted by investor criteria" />
            <StatCard title="Average Yield" value="7.2%" subtitle="Estimated from demo opportunity set" />
            <StatCard title="Managed Projects" value="4" subtitle="Buy, refurbish, rent, maintain pipeline" />
          </div>
        </section>

        <section className="section">
          <div className="grid grid-2">
            <ServiceCard title="AI Matching Preview" description="Recommended property: Birmingham Refurb Opportunity. Reason: strong yield potential, lower entry price, and contractor availability." />
            <ServiceCard title="Lifecycle Pipeline" description="Search → Due diligence → Offer → Legal support → Refurbishment → Tenant placement → Management." />
          </div>
        </section>
      </main>
    </>
  );
}

import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";

const properties = [
  { title: "Manchester Buy-to-Let Apartment", location: "Manchester, UK", price: 185000, yieldRate: 6.8, strategy: "Buy-to-let", tags: ["High demand", "Rental ready", "City centre"] },
  { title: "Birmingham Refurb Opportunity", location: "Birmingham, UK", price: 142000, yieldRate: 8.1, strategy: "Refurbish & rent", tags: ["Value-add", "Contractor match", "Growth area"] },
  { title: "Liverpool Student Rental", location: "Liverpool, UK", price: 160000, yieldRate: 7.4, strategy: "Student let", tags: ["Student market", "Cashflow", "Managed service"] }
];

export default function MarketplacePage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="section">
          <div className="badge">Demo Marketplace</div>
          <h1 style={{ fontSize: 42 }}>Investment opportunities</h1>
          <p className="lead">Explore property opportunities with investment strategy, projected yield, and lifecycle service tags.</p>
        </section>

        <section className="section">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Search filters</h3>
            <div className="grid grid-3">
              <label>Location<input placeholder="Manchester, Birmingham..." /></label>
              <label>Strategy<select><option>Any strategy</option><option>Buy-to-let</option><option>Refurbish & rent</option><option>Student let</option></select></label>
              <label>Budget<input placeholder="£150,000" /></label>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="grid grid-3">
            {properties.map((property) => <PropertyCard key={property.title} {...property} />)}
          </div>
        </section>
      </main>
    </>
  );
}

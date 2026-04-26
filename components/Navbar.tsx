import Link from "next/link";

export default function Navbar() {
  return (
    <div className="container">
      <nav className="nav">
        <Link href="/" className="logo">PropX</Link>
        <div className="navlinks">
          <Link className="button" href="/marketplace">Marketplace</Link>
          <Link className="button" href="/dashboard">Dashboard</Link>
          <a className="button primary" href="#model">How it works</a>
        </div>
      </nav>
    </div>
  );
}

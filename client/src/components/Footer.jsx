import { Heart, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Link className="brand footer-brand" to="/"><span className="brand-mark"><Heart size={17} fill="currentColor"/></span><span>SHE <b>RISE</b><small>WOMEN SUPPORT & AWARENESS</small></span></Link><p>Awareness opens doors. Reliable information helps women find the support and opportunities they deserve.</p></div>
      <div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/resources">All resources</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Resource categories</h4><Link to="/resources?category=Women's%20Rights">Women's rights</Link><Link to="/resources?category=Government%20Schemes">Government schemes</Link><Link to="/resources?category=Helplines">Helplines</Link><Link to="/resources?category=Support%20Organizations">Support organizations</Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} SHE RISE. Built for awareness and access.</span><a href="#top">Back to top <ArrowUpRight size={14}/></a></div>
    <div className="container footer-note">Information is provided for awareness. Verify current eligibility, contact details and services with the official source before taking action.</div>
  </footer>;
}

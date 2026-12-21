import { ArrowDown, ArrowRight, ShieldCheck, Sparkles, BookOpen, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import CategoryCard from "../components/CategoryCard";
import ResourceCard from "../components/ResourceCard";
import ScrollReveal from "../components/ScrollReveal";
import { apiRequest } from "../services/api";

const categories = [
  ["Women's Rights", "Understand equality, dignity, legal protections and where to seek guidance."],
  ["Government Schemes", "Explore public programmes and official information about eligibility and benefits."],
  ["Helplines", "Find contact information for support services after verifying official details."],
  ["Support Organizations", "Discover organizations and public institutions that offer assistance."]
];

export default function Home() {
  const [resources, setResources] = useState([]);
  useEffect(() => { apiRequest("/resources").then(data => setResources(data.resources.slice(0, 3))).catch(() => {}); }, []);
  return <main>
    <section className="hero" id="top">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span/> A SPACE FOR KNOWLEDGE & SUPPORT</span>
          <h1>Her voice.<br/><em>Her rights.</em><br/>Her future.</h1>
          <p className="hero-lead">Every woman deserves to know her rights, discover her opportunities and find the support she needs to move forward.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/resources">Explore resources <ArrowRight size={17}/></Link><Link className="button button-quiet" to="/about">Our purpose</Link></div>
          <div className="hero-trust"><ShieldCheck size={17}/><span>Information-led. Support-focused. Open to everyone.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1100&q=85" alt="Confident woman in warm natural light"/></div>
          <div className="floating-note note-top"><Sparkles size={16}/><span>Knowledge creates possibilities</span></div>
          <div className="floating-note note-bottom"><HeartHandshake size={18}/><span>You are not alone.</span></div>
          <span className="hero-image-caption">A future shaped by awareness</span>
        </div>
      </div>
      <a className="scroll-cue" href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={15}/></a>
    </section>

    <section className="intro-section section-pad" id="discover">
      <div className="container intro-grid">
        <ScrollReveal><span className="eyebrow">WHY SHE RISE EXISTS</span><h2>Information should never be <em>out of reach.</em></h2></ScrollReveal>
        <ScrollReveal delay={120}><p className="large-copy">Finding trustworthy information can be difficult. SHE RISE brings useful starting points together, so visitors can explore rights, public schemes, support contacts and organizations in one welcoming place.</p><Link className="text-link" to="/about">Discover our mission <ArrowRight size={16}/></Link></ScrollReveal>
      </div>
    </section>

    <section className="categories-section section-pad">
      <div className="container">
        <ScrollReveal className="section-heading"><span className="eyebrow">EXPLORE WHAT YOU NEED</span><h2>Knowledge is a form of <em>strength.</em></h2><p>Start with a category. Find information that can help you take the next step.</p></ScrollReveal>
        <div className="category-grid">{categories.map(([category, description], i) => <ScrollReveal key={category} delay={i*90}><CategoryCard category={category} description={description}/></ScrollReveal>)}</div>
      </div>
    </section>

    <section className="story-section">
      <div className="story-image" role="img" aria-label="Women supporting one another"/>
      <div className="story-panel"><span className="eyebrow">A COMMUNITY OF POSSIBILITY</span><h2>When women have access to knowledge, <em>possibilities grow.</em></h2><p>Awareness is a beginning. Reliable information can help people understand available services and make informed decisions.</p><Link className="button button-light" to="/resources">Find support information <ArrowRight size={16}/></Link></div>
    </section>

    <section className="latest-section section-pad">
      <div className="container"><div className="section-heading split-heading"><div><span className="eyebrow">START EXPLORING</span><h2>Featured <em>resources.</em></h2></div><Link className="text-link" to="/resources">View all resources <ArrowRight size={16}/></Link></div>
        {resources.length ? <div className="resource-grid">{resources.map(item => <ResourceCard key={item._id} resource={item}/>)}</div> : <div className="empty-feature glass-card"><BookOpen size={26}/><h3>Your resource library starts here.</h3><p>Browse the directory to explore information by category.</p><Link className="text-link" to="/resources">Explore the directory <ArrowRight size={16}/></Link></div>}
      </div>
    </section>
    <section className="closing-cta"><div className="container closing-inner"><span className="eyebrow">TAKE THE FIRST STEP</span><h2>Knowledge can open <em>new doors.</em></h2><p>Explore information, understand your options and find official sources.</p><Link className="button button-primary" to="/resources">Explore SHE RISE <ArrowRight size={17}/></Link></div></section>
  </main>;
}

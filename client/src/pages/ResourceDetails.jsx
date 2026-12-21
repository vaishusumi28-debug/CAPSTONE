import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, ExternalLink, Phone } from "lucide-react";
import { apiRequest } from "../services/api";

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { apiRequest(`/resources/${id}`).then(data=>setResource(data.resource)).catch(err=>setError(err.message)); }, [id]);
  if (error) return <main className="inner-page section-pad"><div className="container empty-state glass-card"><h2>Resource unavailable</h2><p>{error}</p><Link className="button button-primary" to="/resources">Back to resources</Link></div></main>;
  if (!resource) return <main className="inner-page section-pad"><div className="container loading-state">Loading resource…</div></main>;
  return <main className="inner-page"><section className="page-hero compact"><div className="container"><Link className="back-link" to="/resources"><ArrowLeft size={16}/> Back to resources</Link><span className="eyebrow">{resource.category}</span><h1>{resource.title}</h1><p>Resource information and official reference links.</p></div></section>
    <section className="section-pad"><div className="container detail-layout"><article className="detail-content glass-card"><span className="eyebrow">ABOUT THIS RESOURCE</span><h2>Overview</h2><p className="detail-description">{resource.description}</p><div className="detail-meta"><span><CalendarDays size={17}/> Added {new Date(resource.dateAdded || resource.createdAt).toLocaleDateString()}</span></div></article><aside className="detail-aside glass-card"><h3>Contact & official source</h3>{resource.contactNumber ? <p className="contact-line"><Phone size={17}/>{resource.contactNumber}</p> : <p className="muted">No contact number listed. Visit the official source for current contact information.</p>}{resource.websiteLink && <a className="button button-primary full-button" href={resource.websiteLink} target="_blank" rel="noreferrer">Visit official website <ExternalLink size={16}/></a>}<p className="tiny-note">Always confirm current details, eligibility and service availability with the responsible official organization.</p></aside></div></section></main>;
}

import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function ResourceCard({ resource }) {
  return <article className="resource-card glass-card">
    <div className="resource-card-top"><span className="eyebrow-pill">{resource.category}</span><span className="resource-date">{new Date(resource.dateAdded || resource.createdAt).toLocaleDateString()}</span></div>
    <h3>{resource.title}</h3><p>{resource.description}</p>
    <div className="resource-card-bottom"><Link className="text-link" to={`/resources/${resource._id}`}>View details <ArrowUpRight size={16}/></Link>{resource.websiteLink && <a className="subtle-icon-link" href={resource.websiteLink} target="_blank" rel="noreferrer" aria-label="Open official website"><ExternalLink size={16}/></a>}</div>
  </article>;
}

import { Link } from "react-router-dom";
import { Scale, Landmark, PhoneCall, HandHeart, ArrowUpRight } from "lucide-react";

const icons = { "Women's Rights": Scale, "Government Schemes": Landmark, "Helplines": PhoneCall, "Support Organizations": HandHeart };
export default function CategoryCard({ category, description, count }) {
  const Icon = icons[category] || Scale;
  return <Link className="category-card glass-card" to={`/resources?category=${encodeURIComponent(category)}`}>
    <span className="category-icon"><Icon size={23}/></span><span className="category-count">{count ?? "Explore"} {count === undefined ? "" : "resources"}</span>
    <h3>{category}</h3><p>{description}</p><span className="card-link">Explore category <ArrowUpRight size={16}/></span>
  </Link>;
}

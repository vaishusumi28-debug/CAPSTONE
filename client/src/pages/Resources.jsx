import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import ResourceCard from "../components/ResourceCard";
import { apiRequest } from "../services/api";

const categories = ["All categories", "Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];

export default function Resources() {
  const [params, setParams] = useSearchParams();
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All categories");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (category !== "All categories") query.set("category", category);
    apiRequest(`/resources?${query.toString()}`)
      .then(data => { if (active) setResources(data.resources); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    const timer = setTimeout(() => setParams(Object.fromEntries(query.entries()), { replace: true }), 250);
    return () => { active = false; clearTimeout(timer); };
  }, [search, category, setParams]);

  return <main className="inner-page"><section className="page-hero compact"><div className="container"><span className="eyebrow">THE RESOURCE DIRECTORY</span><h1>Find the information <em>you need.</em></h1><p>Explore information by topic, search by title and follow official links for details.</p></div></section>
    <section className="section-pad resources-page"><div className="container">
      <div className="resource-toolbar glass-card"><label className="search-box"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search resources by title..." aria-label="Search resources by title"/></label><label className="filter-box"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c=><option key={c}>{c}</option>)}</select></label><button className="clear-button" onClick={()=>{setSearch("");setCategory("All categories");}}><X size={15}/> Clear</button></div>
      <div className="results-meta"><span>{loading ? "Loading resources…" : `${resources.length} resource${resources.length === 1 ? "" : "s"} found`}</span><span>Browse with confidence. Verify details with the source.</span></div>
      {error && <div className="alert alert-error">{error} — check that the backend is running.</div>}
      {loading ? <div className="loading-state">Gathering resources<span>…</span></div> : resources.length ? <div className="resource-grid">{resources.map(resource=><ResourceCard key={resource._id} resource={resource}/>)}</div> : <div className="empty-state glass-card"><Search size={28}/><h3>No matching resources</h3><p>Try another title or choose a different category.</p><button className="button button-primary" onClick={()=>{setSearch("");setCategory("All categories");}}>Clear filters</button></div>}
    </div></section></main>;
}

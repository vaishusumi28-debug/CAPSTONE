import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Scale, Landmark, PhoneCall, HandHeart, Plus, ArrowUpRight } from "lucide-react";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";

const groups = [["Women's Rights",Scale],["Government Schemes",Landmark],["Helplines",PhoneCall],["Support Organizations",HandHeart]];

export default function Dashboard() {
  const [resources,setResources] = useState([]);
  const [error,setError] = useState("");
  const { admin } = useAuth();
  async function load() { try { const data=await apiRequest("/resources"); setResources(data.resources); setError(""); } catch(e) { setError(e.message); } }
  useEffect(()=>{load();},[]);
  return <main className="admin-page"><div className="container"><div className="admin-heading"><div><span className="eyebrow">SHE RISE / ADMIN</span><h1>Good to see you, <em>{admin?.name || "Admin"}.</em></h1><p>Here is an overview of your resource directory.</p></div><Link className="button button-primary" to="/admin/resources/new"><Plus size={17}/> Add resource</Link></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="stats-grid"><article className="stat-card glass-card"><BookOpen/><span>Total resources</span><strong>{resources.length}</strong></article>{groups.map(([name,Icon])=><article className="stat-card glass-card" key={name}><Icon/><span>{name}</span><strong>{resources.filter(r=>r.category===name).length}</strong></article>)}</div>
    <section className="admin-table-card glass-card"><div className="table-heading"><div><span className="eyebrow">CONTENT MANAGEMENT</span><h2>Recent resources</h2></div><Link className="text-link" to="/admin/resources">Manage all <ArrowUpRight size={16}/></Link></div>
      {resources.length ? <div className="table-wrap"><table><thead><tr><th>Resource</th><th>Category</th><th>Date added</th><th>Action</th></tr></thead><tbody>{resources.slice(0,6).map(r=><tr key={r._id}><td><strong>{r.title}</strong></td><td><span className="eyebrow-pill">{r.category}</span></td><td>{new Date(r.dateAdded).toLocaleDateString()}</td><td><Link className="table-action" to={`/admin/resources/${r._id}/edit`}>Edit</Link></td></tr>)}</tbody></table></div> : <p className="muted table-empty">No resources yet. Add your first resource.</p>}
    </section>
  </div></main>;
}

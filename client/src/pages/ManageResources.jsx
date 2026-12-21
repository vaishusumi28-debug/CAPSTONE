import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { apiRequest } from "../services/api";

export default function ManageResources() {
  const [items,setItems]=useState([]);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  async function load(){try{const d=await apiRequest("/resources");setItems(d.resources);setError("");}catch(e){setError(e.message);}}
  useEffect(()=>{load();},[]);
  async function remove(item){
    if(!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    try{await apiRequest(`/resources/${item._id}`,{method:"DELETE"});setNotice("Resource deleted.");load();}
    catch(e){setError(e.message);}
  }
  return <main className="admin-page"><div className="container"><div className="admin-heading"><div><span className="eyebrow">ADMIN / CONTENT</span><h1>Manage <em>resources.</em></h1><p>Keep directory information accurate and up to date.</p></div><Link className="button button-primary" to="/admin/resources/new"><Plus size={17}/> Add resource</Link></div>
    {error&&<div className="alert alert-error">{error}</div>}{notice&&<div className="alert alert-success">{notice}</div>}
    <section className="admin-table-card glass-card"><div className="table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Contact</th><th>Actions</th></tr></thead><tbody>{items.map(item=><tr key={item._id}><td><strong>{item.title}</strong><small className="table-description">{item.description.slice(0,85)}…</small></td><td>{item.category}</td><td>{item.contactNumber||"—"}</td><td><div className="table-actions"><Link className="table-icon edit" to={`/admin/resources/${item._id}/edit`} aria-label="Edit"><Pencil size={16}/></Link><button className="table-icon delete" onClick={()=>remove(item)} aria-label="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>{!items.length&&<p className="muted table-empty">No resources have been added yet.</p>}</section>
  </div></main>;
}

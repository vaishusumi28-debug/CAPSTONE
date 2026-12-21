import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { apiRequest } from "../services/api";

const categories=["Women's Rights","Government Schemes","Helplines","Support Organizations"];
const blank={title:"",category:"Women's Rights",description:"",contactNumber:"",websiteLink:""};

export default function ResourceForm() {
  const { id }=useParams(); const editing=Boolean(id); const navigate=useNavigate();
  const [form,setForm]=useState(blank); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  useEffect(()=>{if(editing) apiRequest(`/resources/${id}`).then(d=>setForm({...blank,...d.resource})).catch(e=>setError(e.message));},[id,editing]);
  function change(e){setForm(old=>({...old,[e.target.name]:e.target.value}));}
  async function submit(e){
    e.preventDefault();setError("");
    if(form.description.trim().length<20) return setError("Description must contain at least 20 characters.");
    if(form.websiteLink && !/^https?:\/\/.+\..+/.test(form.websiteLink)) return setError("Enter a valid URL beginning with https:// or http://.");
    setBusy(true);
    try{await apiRequest(editing?`/resources/${id}`:"/resources",{method:editing?"PUT":"POST",body:JSON.stringify(form)});navigate("/admin/resources");}
    catch(e){setError(e.message);}
    finally{setBusy(false);}
  }
  return <main className="admin-page"><div className="container form-container"><Link className="back-link" to="/admin/resources"><ArrowLeft size={16}/> Back to resources</Link><div className="admin-heading compact-heading"><div><span className="eyebrow">ADMIN / RESOURCE LIBRARY</span><h1>{editing?"Edit":"Add a new"} <em>resource.</em></h1><p>Enter clear information and link to an official source.</p></div></div>
    <form className="resource-form glass-card" onSubmit={submit}>
      <label>Resource title<input name="title" value={form.title} onChange={change} maxLength="140" required placeholder="Enter a clear resource title"/></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <label className="full-field">Description<textarea name="description" value={form.description} onChange={change} minLength="20" maxLength="5000" rows="6" required placeholder="Describe this resource in at least 20 characters."/></label>
      <label>Contact number <span className="optional">(optional)</span><input name="contactNumber" value={form.contactNumber} onChange={change} maxLength="40" placeholder="Only enter a verified number"/></label>
      <label>Official website link <span className="optional">(optional)</span><input name="websiteLink" type="url" value={form.websiteLink} onChange={change} placeholder="https://example.gov.in"/></label>
      {error&&<div className="alert alert-error full-field">{error}</div>}
      <div className="form-actions full-field"><button className="button button-primary" disabled={busy}><Save size={17}/>{busy?"Saving…":editing?"Save changes":"Publish resource"}</button><Link className="button button-quiet" to="/admin/resources">Cancel</Link></div>
    </form>
  </div></main>;
}

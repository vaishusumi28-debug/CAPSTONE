import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Heart, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function signOut() {
    logout();
    setOpen(false);
    navigate("/");
  }

  const links = [["Home", "/"], ["About", "/about"], ["Resources", "/resources"], ["Contact", "/contact"]];
  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav-shell container">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Heart size={17} fill="currentColor" /></span>
          <span>SHE <b>RISE</b><small>WOMEN SUPPORT & AWARENESS</small></span>
        </Link>
        <button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
          {admin ? <>
            <Link to="/admin/dashboard" className="nav-admin" onClick={() => setOpen(false)}><LayoutDashboard size={16}/> Dashboard</Link>
            <button className="nav-login" onClick={signOut}><LogOut size={16}/> Logout</button>
          </> : <Link to="/admin/login" className="nav-login" onClick={() => setOpen(false)}><LogIn size={16}/> Admin Login</Link>}
        </div>
      </nav>
    </header>
  );
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Auth from './Auth';
import Dashboard from './Dashboard';
import SessionForm from './SessionForm';
import Quote from './Quote';
import './style.css';

const Protected = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" />;

function Nav() {
  const go = useNavigate();
  const logout = () => { localStorage.clear(); go('/login'); };
  return (
    <nav>
      <Link to="/" className="brand">♀ SheEmpower</Link>
      {localStorage.getItem('token')
        ? <><Link to="/">Dashboard</Link><Link to="/add">Add session</Link><button onClick={logout}>Log out</button></>
        : <><Link to="/login">Log in</Link><Link to="/register">Register</Link></>}
    </nav>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Nav />
    <header>
      <div>
        <h1>Women Support &amp; Awareness Portal</h1>
        <p>Educate. Empower. Support. Plan what you want to learn and see yourself grow.</p>
      </div>
      <img className="hero" src="/hero.jpg" alt="Smiling woman among pink flowers" />
    </header>
    <Quote />
    <main>
      <Routes>
        <Route path="/login" element={<Auth key="login" />} />
        <Route path="/register" element={<Auth key="register" register />} />
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/add" element={<Protected><SessionForm key="add" /></Protected>} />
        <Route path="/edit/:id" element={<Protected><SessionForm key="edit" /></Protected>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
    <div className="pictures">
      <img src="/flowers.jpg" alt="Illustration of a woman with flowers" />
      <img src="/heart.jpg" alt="Woman making a heart with her hand" />
    </div>
    <footer>
  <p>
    Need help now? Emergency <a href="tel:112">112</a>.
    Women helpline <a href="tel:181">181</a>.
    Cyber crime <a href="tel:1930">1930</a>.
  </p>

  <p>
    © {new Date().getFullYear()} Ruppa Srivarshini.
    All Rights Reserved.
  </p>
</footer>
</BrowserRouter>
);
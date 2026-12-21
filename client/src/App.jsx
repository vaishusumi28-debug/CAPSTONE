import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ManageResources from "./pages/ManageResources";
import ResourceForm from "./pages/ResourceForm";
import "./styles/global.css";

function Layout() {
  return <><Navbar/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/>
    <Route path="/resources" element={<Resources/>}/><Route path="/resources/:id" element={<ResourceDetails/>}/>
    <Route path="/contact" element={<Contact/>}/><Route path="/admin/login" element={<AdminLogin/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route path="/admin/dashboard" element={<Dashboard/>}/>
      <Route path="/admin/resources" element={<ManageResources/>}/>
      <Route path="/admin/resources/new" element={<ResourceForm/>}/>
      <Route path="/admin/resources/:id/edit" element={<ResourceForm/>}/>
    </Route>
    <Route path="*" element={<main className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This page wandered <em>off course.</em></h1><a className="button button-primary" href="/">Return home</a></main>}/>
  </Routes><Footer/></>;
}

export default function App() {
  return <BrowserRouter><AuthProvider><Layout/></AuthProvider></BrowserRouter>;
}

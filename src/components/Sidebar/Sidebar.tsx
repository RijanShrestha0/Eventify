// import type { User as FirebaseUser } from "firebase/auth";
import { Calendar, Compass, PlusCircle, UserIcon, LogOut } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { logout } from "../../../lib/firebase";
import "./Sidebar.css";

export default function Sidebar() {
    return (
        <nav className="sidebar-nav glasscard">
            <div className="logo-container">
                <Link to="/" className="logo-link">
                    <div className="logo-icon">E</div>
                    <span className="logo-text">Eventify</span>
                </Link>
            </div>
      
            <div className="links-container">
                <NavLink to="/dashboard" className="nav-link">
                    <div className="nav-link-icon-wrapper"><Calendar size={20} /></div>
                    <span className="nav-link-label">Dashboard</span>
                </NavLink>
                <NavLink to="/explore" className="nav-link">
                    <div className="nav-link-icon-wrapper"><Compass size={20} /></div>
                    <span className="nav-link-label">Explore</span>
                </NavLink>
                <NavLink to="/create" className="nav-link">
                    <div className="nav-link-icon-wrapper"><PlusCircle size={20} /></div>
                    <span className="nav-link-label">Create</span>
                </NavLink>
                <NavLink to="/profile" className="nav-link">
                    <div className="nav-link-icon-wrapper"><UserIcon size={20} /></div>
                    <span className="nav-link-label">Profile</span>
                </NavLink>
            </div>

            <div className="sidebar-footer">
                <button 
                onClick={() => {
                    logout();
                }}
                className="logout-btn"
                >
                <LogOut size={20} />
                <span className="logout-label">Logout</span>
                </button>
            </div>

        </nav>
    )
}
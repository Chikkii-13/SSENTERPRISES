import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  PackageSearch,
  Truck,
  LogOut
} from "lucide-react";

import "./sidebar.css";

export default function Sidebar() {

  const navigate = useNavigate();

  function logout() {

    localStorage.removeItem(
      "swifttrack_logged_in"
    );

    navigate("/login");
  }

  return (

    <aside
      className="sidebar"
      id="swifttrack-sidebar"
    >

      <h2 className="sidebar-logo">
        SwiftTrack
      </h2>

      <p className="sidebar-heading">
        MAIN MENU
      </p>

      <nav>

        <NavLink to="/" end>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/pod-entry">
          <ClipboardList size={18} />
          POD Entry
        </NavLink>

        <NavLink to="/records">
          <PackageSearch size={18} />
          POD Records
        </NavLink>

        <NavLink to="/services">
          <Truck size={18} />
          Services
        </NavLink>

      </nav>

      <button
        className="sidebar-logout"
        onClick={logout}
      >
        <LogOut size={18} />
        Logout
      </button>

    </aside>
  );
}
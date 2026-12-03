import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";

import "./AppLayout.css";

export default function AppLayout() {

  return (

    <div
      className="app-layout"
      id="swifttrack-app-layout"
    >

      <Sidebar />

      <main className="app-content">

        <header className="app-header">
          <h3>SwiftTrack Management</h3>
          <span>Admin Panel</span>
        </header>

        <div className="app-page-area">
          <Outlet />
        </div>

      </main>

    </div>
  );
}
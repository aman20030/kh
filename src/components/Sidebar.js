import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  FaChevronLeft,
  FaChevronRight,
  FaHome,
  FaUsers,
  FaCogs,
  FaGift,
  FaTags,
  FaBullhorn,
  FaSignOutAlt,
  FaUserCircle
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const menuItems = [
    { icon: <FaHome />, label: "Dashboard", path: "/" },
    { icon: <FaUsers />, label: "Client Onboard", path: "/client" },
    { icon: <FaCogs />, label: "Admin Console", path: "/admin" },
    { icon: <FaTags />, label: "Offers", path: "/offers" },
    { icon: <FaGift />, label: "Rewards", path: "/rewards" },
    { icon: <FaUsers />, label: "Requests", path: "/requests" },
    { icon: <FaBullhorn />, label: "Ads", path: "/ads" },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      <div className="top-section">
        <div className="logo">
          <span className="logo-en">Khud</span>
          <span className="logo-hi">पे</span>
        </div>
        <div className="toggle-btn" onClick={toggleSidebar}>
          {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
        </div>
      </div>

      <ul className="menu">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `menu-link ${isActive ? "active" : ""} ${!isOpen ? "collapsed" : ""}`
              }
            >
              <div className="icon">{item.icon}</div>
              <span className="label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="bottom-section">
        <NavLink to="/user-details" className="user-info">
          <FaUserCircle className="user-icon" />
          <span className="label">username</span>
        </NavLink>
        <NavLink to="/logout" className="logout">
          <FaSignOutAlt />
          <span className="label">Logout</span>
        </NavLink>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./header.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import SearchIcon from '@mui/icons-material/Search';

function Header(props) {
  const [eventpopup, setEventpopup] = useState(false);
  const [helpline, setHelpline] = useState(false);
  const [events, setEvents] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  }

  const handleLogout = async () => {
    props.showLoader();
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/logout`, {}, { withCredentials: true });
      props.handleLogin(false);
      localStorage.clear();
      navigate('/');
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.error || "Logout failed");
    } finally {
      props.hideLoader();
    }
  }

  const handleOpenPopup = (popup) => {
    if (popup === "event") {
      setEventpopup(true);
    } else {
      setHelpline(true);
    }
  };

  const handleClosePopup = (popup) => {
    if (popup === "event") {
      setEventpopup(false);
    } else {
      setHelpline(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/notification/get`);
      setEvents(response.data.notifications);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (eventpopup) {
      fetchEvents();
    }
  }, [eventpopup]);

  return (
    <div className="header">
      {/* Header Brand Section */}
      <div className="header-top">
        <div className="header-container">
          <div className="header-brand">
            <Link to="/" className="header-logo-container">
              <img
                className="header-logo"
                alt="IIIT Guwahati Logo"
                src="https://upload.wikimedia.org/wikipedia/en/2/22/Indian_Institute_of_Information_Technology%2C_Guwahati_Logo.svg"
              />
            </Link>
            <div className="header-titles">
              <h1 className="header-title-hi">भारतीय सूचना प्रौद्योगिकी संस्थान गुवाहाटी</h1>
              <h1 className="header-title-en">Indian Institute of Information Technology Guwahati</h1>
              <p className="header-location">Guwahati, Assam - 781015, India</p>
            </div>
          </div>

          <div className="header-actions">
            <div className="header-socials">
              <a href="https://www.linkedin.com/school/indian-institute-of-information-technology/" target="_blank" rel="noopener noreferrer">
                <img src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png" alt="LinkedIn" />
              </a>
              <a href="https://www.instagram.com/iiit.guwahati/" target="_blank" rel="noopener noreferrer">
                <img src="https://cdn-icons-png.flaticon.com/128/2111/2111463.png" alt="Instagram" />
              </a>
            </div>
            <div className="header-search">
              <input type="text" placeholder="Search..." className="header-search-input" />
              <SearchIcon className="search-icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>
            Home
          </Link>
          <div
            onClick={props.isLogin ? handleLogout : handleLogin}
            className={`nav-link ${location.pathname === "/login" ? "active" : ""}`}
          >
            {props.isLogin ? "Logout" : "Login"}
          </div>
          <Link to="/stock" className={`nav-link ${location.pathname === "/stock" ? "active" : ""}`}>
            Stock View
          </Link>

          <div
            className="nav-link dropdown"
            onMouseEnter={() => handleOpenPopup("event")}
            onMouseLeave={() => handleClosePopup("event")}
          >
            <span className="dropdown-trigger">New Events <ArrowDropDownIcon /></span>
            {eventpopup && (
              <div className="dropdown-menu">
                {events.length > 0 ? (
                  events.map((item, index) => (
                    <div key={index} className="dropdown-item">{item.title}</div>
                  ))
                ) : (
                  <div className="dropdown-item empty">No new events</div>
                )}
              </div>
            )}
          </div>

          <div
            className="nav-link dropdown"
            onMouseEnter={() => handleOpenPopup("helpline")}
            onMouseLeave={() => handleClosePopup("helpline")}
          >
            <span className="dropdown-trigger">Helpline <ArrowDropDownIcon /></span>
            {helpline && (
              <div className="dropdown-menu helpline-menu">
                <div className="dropdown-item">Disaster Management: 1007</div>
                <div className="dropdown-item">Emergency: 108</div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Elaborate Hero Banner */}
      {location.pathname === "/" && (
        <div className="hero-banner">
          <img
            src="https://images.shiksha.com/mediadata/images/1601352019phpsSsFXa.png"
            alt="IIIT Guwahati Campus"
            className="hero-image"
          />
          <div className="hero-overlay">
            <div className="hero-content">
              <h2 className="hero-title">Wellness & Health Centre</h2>
              <p className="hero-description">Committed to providing quality healthcare services to the IIIT Guwahati community.</p>
              <div className="hero-badge">Open 24/7 for Emergencies</div>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

export default Header;

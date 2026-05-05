import React from 'react';
import './footer.css';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

function Footer() {
  const today = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = today.toLocaleDateString(undefined, options);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-brand">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/2/22/Indian_Institute_of_Information_Technology%2C_Guwahati_Logo.svg"
              alt="IIIT Guwahati Logo"
              className="footer-logo"
            />
            <div className="footer-brand-text">
              <h3 className="footer-title">IIIT Guwahati</h3>
              <p className="footer-subtitle">Indian Institute of Information Technology</p>
            </div>
          </div>

          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <LocationOnIcon fontSize="small" />
              <span>Guwahati, Assam - 781015</span>
            </div>
            <div className="footer-contact-item">
              <LocalPhoneIcon fontSize="small" />
              <span>0361 263 0015</span>
            </div>
            <div className="footer-contact-item">
              <EmailIcon fontSize="small" />
              <a href="mailto:yaduvansiatul370@gmail.com">yaduvansiatul370@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-status">
            <h4 className="footer-status-title">Current Status</h4>
            <div className="footer-date-badge">
              <span className="date-label">Date:</span>
              <span className="date-value">{formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {today.getFullYear()} IIIT Guwahati Dispensary. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
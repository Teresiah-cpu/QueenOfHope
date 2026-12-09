
import { Link } from 'react-router-dom';

import {
    FaFacebookF,
    FaTiktok,
    FaWhatsapp,
    FaInstagram,
    FaYoutube
} from 'react-icons/fa6';

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-container">

                {/* About */}
                <div className="footer-about">
                    <h2>Queen of Hope</h2>

                    <p>
                        Empowering women, restoring hope and transforming
                        lives through advocacy, sisterhood and faith.
                    </p>

                    {/* Social Media */}
                    <div className="footer-socials">

                        <div className="social-item">
                            <span className="social-icon">
                                <FaFacebookF />
                            </span>
                            <span className="social-label">
                                Follow us on Facebook
                            </span>
                        </div>

                        <div className="social-item">
                            <span className="social-icon">
                                <FaTiktok />
                            </span>
                            <span className="social-label">
                                Follow us on TikTok
                            </span>
                        </div>

                        <div className="social-item">
                            <span className="social-icon">
                                <FaWhatsapp />
                            </span>
                            <span className="social-label">
                                Join our WhatsApp community
                            </span>
                        </div>

                        <div className="social-item">
                            <span className="social-icon">
                                <FaInstagram />
                            </span>
                            <span className="social-label">
                                Follow us on Instagram
                            </span>
                        </div>

                        <div className="social-item">
                            <span className="social-icon">
                                <FaYoutube />
                            </span>
                            <span className="social-label">
                                Subscribe on YouTube
                            </span>
                        </div>

                    </div>
                </div>

                {/* Explore */}
                <div className="footer-links">
                    <h3>Explore</h3>

                    <Link to="/about">About Us</Link>
                    <Link to="/programs">Our Programs</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/meetings">Meetings</Link>
                </div>

                {/* Get Involved */}
                <div className="footer-links">
                    <h3>Get Involved</h3>

                    <Link to="/join">Become a Member</Link>
                    <Link to="/volunteer">Volunteer</Link>
                    <Link to="/donate">Donate</Link>
                    <Link to="/get-help">Get Help</Link>

                    {/* Administration */}
                    <a
                        href="https://queen-of-hope-backend.onrender.com/admin/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Staff Login
                    </a>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Reach Us</h3>

                    <p>
                        Phone: <a href="tel:+254741626119">
                            +254 741 626 119
                        </a>
                    </p>

                    <p>
                        Email: <a href="mailto:terrywambo2018@gmail.com">
                            terrywambo2018@gmail.com
                        </a>
                    </p>

                    <p>Kenya</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Queen of Hope Organization.
                    All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;

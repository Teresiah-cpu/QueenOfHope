
import { Link } from 'react-router-dom';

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
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Reach Us</h3>

                    <p>Contact details to be confirmed</p>
                    <p>Phone number to be confirmed</p>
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

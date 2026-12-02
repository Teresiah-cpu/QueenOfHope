
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const navigationLinks = [
    { path: '/about', label: 'About' },
    { path: '/programs', label: 'Programs' },
    { path: '/empowerment', label: 'Empowerment' },
    { path: '/events', label: 'Events' },
    { path: '/meetings', label: 'Meetings' },
    
    { path: '/devotionals', label: 'Devotionals' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
    { path: '/volunteer', label: 'Volunteer' },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <div className="help-strip">
                <p>
                    Need support or assistance?
                    {' '}
                    <Link to="/get-help" onClick={closeMenu}>
                        Get help now
                    </Link>
                </p>
            </div>

            <header className="site-header">
                <div className="header-container">

                    <Logo />

                    <nav
                        id="main-navigation"
                        className={`desktop-navigation ${
                            menuOpen ? 'mobile-navigation-open' : ''
                        }`}
                        aria-label="Main navigation"
                    >
                        {navigationLinks.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    isActive ? 'nav-link active-link' : 'nav-link'
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}

                        <div className="mobile-action-links">
                            <Link
                                to="/join"
                                className="button-outline"
                                onClick={closeMenu}
                            >
                                Join
                            </Link>
                            <Link
                                to="/volunteer"
                                className="button-outline"
                                onClick={closeMenu}
                            >
                                Volunteer
                            </Link>
                            

                            <Link
                                to="/donate"
                                className="button-gold"
                                onClick={closeMenu}
                            >
                                Donate
                            </Link>
                        </div>
                    </nav>

                    <div className="desktop-actions">
                        <Link to="/join" className="button-outline">
                            Join
                        </Link>

                        <Link to="/donate" className="button-gold">
                            Donate
                        </Link>
                    </div>

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="main-navigation"
                    >
                        {menuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>

                </div>
            </header>
        </>
    );
}

export default Header;

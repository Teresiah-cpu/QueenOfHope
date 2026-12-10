
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, ChevronDown } from 'lucide-react';

import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

const navigationLinks = [
    { path: '/about', label: 'About' },
    { path: '/events', label: 'Events' },
    { path: '/meetings', label: 'Meetings' },
    { path: '/devotionals', label: 'Devotionals' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
    { path: '/volunteer', label: 'Volunteer' },
];

const moreLinks = [
    { path: '/programs', label: 'Programs' },
    { path: '/empowerment', label: 'Empowerment' },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const [logoutError, setLogoutError] = useState('');

    const { user, logout } = useAuth();
    const location = useLocation();

    const closeMenu = () => {
        setMenuOpen(false);
        setMoreOpen(false);
    };

    const handleLogout = async () => {
        setLogoutError('');

        try {
            await logout();
            closeMenu();
        } catch (error) {
            setLogoutError(error.message || 'Unable to log out. Please try again.');
        }
    };

    const moreIsActive = moreLinks.some(
        (item) => location.pathname === item.path ||
            location.pathname.startsWith(`${item.path}/`)
    );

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

                        <div
                            className={`nav-dropdown ${
                                moreOpen ? 'more-menu-open' : ''
                            }`}
                        >
                            <button
                                type="button"
                                className={`nav-link dropdown-toggle ${
                                    moreIsActive ? 'active-link' : ''
                                }`}
                                onClick={() => setMoreOpen(!moreOpen)}
                                aria-expanded={moreOpen}
                                aria-haspopup="true"
                            >
                                More
                                <ChevronDown
                                    size={14}
                                    className="dropdown-chevron"
                                />
                            </button>

                            <div className="dropdown-menu">
                                {moreLinks.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive
                                                ? 'dropdown-link active-dropdown-link'
                                                : 'dropdown-link'
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>

                        <NavLink
                            to={user ? '/dashboard' : '/login'}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive
                                    ? 'nav-link account-nav-link active-link'
                                    : 'nav-link account-nav-link'
                            }
                        >
                            {user ? 'Dashboard' : 'Login'}
                        </NavLink>

                        <div className="mobile-action-links">
                            <Link
                                to="/join"
                                className="button-outline"
                                onClick={closeMenu}
                            >
                                Join
                            </Link>

                            <Link
                                to="/donate"
                                className="button-gold"
                                onClick={closeMenu}
                            >
                                Donate
                            </Link>

                            {user && (
                                <button
                                    type="button"
                                    className="button-outline"
                                    onClick={handleLogout}
                                >
                                    <LogOut size={16} />
                                    Log Out
                                </button>
                            )}
                        </div>
                    </nav>

                    <div className="desktop-actions">
                        <Link to="/join" className="button-outline">
                            Join
                        </Link>

                        <Link to="/donate" className="button-gold">
                            Donate
                        </Link>

                        {user && (
                            <button
                                type="button"
                                className="button-outline logout-button"
                                onClick={handleLogout}
                            >
                                <LogOut size={15} />
                                Log Out
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => {
                            setMenuOpen(!menuOpen);
                            setMoreOpen(false);
                        }}
                        aria-label={
                            menuOpen
                                ? 'Close navigation menu'
                                : 'Open navigation menu'
                        }
                        aria-expanded={menuOpen}
                        aria-controls="main-navigation"
                    >
                        {menuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>

                {logoutError && (
                    <p className="header-auth-error" role="alert">
                        {logoutError}
                    </p>
                )}
            </header>
        </>
    );
}

export default Header;

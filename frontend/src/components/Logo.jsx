
import { Link } from 'react-router-dom';
import logoImage from '../assets/logo.png';

function Logo() {
    return (
        <Link to="/" className="logo" aria-label="Queen of Hope Organization home">
            <span className="logo-icon">
                <img
                    src={logoImage}
                    alt="Queen of Hope Organization logo"
                />
            </span>

            <span className="logo-text">
                <span className="logo-name">Queen of Hope</span>
                <span className="logo-subtitle">Organization</span>
            </span>
        </Link>
    );
}

export default Logo;

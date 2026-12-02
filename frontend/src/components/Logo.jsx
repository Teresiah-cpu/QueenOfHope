
import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';

function Logo() {
    return (
        <Link to="/" className="logo" aria-label="Queen of Hope Organization home">
            <span className="logo-icon">
                <Crown size={22} strokeWidth={2} />
            </span>

            <span className="logo-text">
                <span className="logo-name">Queen of Hope</span>
                <span className="logo-subtitle">Organization</span>
            </span>
        </Link>
    );
}

export default Logo;

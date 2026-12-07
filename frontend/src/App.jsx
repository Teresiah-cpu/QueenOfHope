
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Empowerment from './pages/Empowerment';
import Events from './pages/Events';
import Meetings from './pages/Meetings';
import Devotionals from './pages/Devotionals';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Join from './pages/Join';
import Donate from './pages/Donate';
import GetHelp from './pages/GetHelp';
import Volunteer from './pages/Volunteer';

import FloatingWhatsApp from './components/FloatingWhatsApp';
import Chatbot from './components/Chatbot';
import BackToTop from './components/BackToTop';

import './styles/global.css';

// Temporary page component
function PagePlaceholder({ title, description }) {
    return (
        <main className="page-content">
            <h1>{title}</h1>
            <p>{description}</p>
        </main>
    );
}

// Page displayed when a URL does not exist
function NotFound() {
    return (
        <main className="page-content">
            <h1>Page Not Found</h1>
            <p>
                Sorry, the page you are looking for could not be found.
            </p>
        </main>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* About */}
                <Route path="/about" element={<About />} />

                {/* Programs */}
                <Route path="/programs" element={<Programs />} />

                {/* Empowerment */}
                <Route path="/empowerment" element={<Empowerment />} />

                {/* Events */}
                <Route path="/events" element={<Events />} />

                {/* Meetings */}
                <Route path="/meetings" element={<Meetings />} />

                {/* Devotionals */}
                <Route path="/devotionals" element={<Devotionals />} />

                {/* Gallery */}
                <Route path="/gallery" element={<Gallery />} />

                {/* Contact */}
                <Route path="/contact" element={<Contact />} />

                {/* Membership */}
                <Route path="/join" element={<Join />} />

                {/* Donations */}
                <Route path="/donate" element={<Donate />} />

                {/* Get Help */}
                <Route path="/get-help" element={<GetHelp />} />

                {/* Volunteer */}
                <Route path="/volunteer" element={<Volunteer />} />

                {/* Unknown routes */}
                <Route path="*" element={<NotFound />} />
            </Routes>

            <FloatingWhatsApp />
            <Chatbot />
            <BackToTop />

            <Footer />
        </BrowserRouter>
    );
}

export default App;

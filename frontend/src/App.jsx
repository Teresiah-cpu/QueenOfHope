
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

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

import Login from './pages/Login';
import Register from './pages/Register';
import MemberDashboard from './pages/MemberDashboard';

import { AuthProvider, useAuth } from './context/AuthContext';

import FloatingWhatsApp from './components/FloatingWhatsApp';
import Chatbot from './components/Chatbot';
import BackToTop from './components/BackToTop';

import './styles/global.css';
import './styles/account.css';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <main className="page-content">
                <p>Loading your account...</p>
            </main>
        );
    }

    return user ? children : <Navigate to="/login" replace />;
}

function AppContent() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/empowerment" element={<Empowerment />} />
                <Route path="/events" element={<Events />} />
                <Route path="/meetings" element={<Meetings />} />
                <Route path="/devotionals" element={<Devotionals />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />

                {/* Existing public forms */}
                <Route path="/join" element={<Join />} />
                <Route path="/donate" element={<Donate />} />
                <Route path="/get-help" element={<GetHelp />} />
                <Route path="/volunteer" element={<Volunteer />} />

                {/* Member account pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MemberDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <main className="page-content">
                            <h1>Page Not Found</h1>
                            <p>
                                Sorry, the page you are looking for could not be found.
                            </p>
                        </main>
                    }
                />
            </Routes>

            <FloatingWhatsApp />
            <Chatbot />
            <BackToTop />

            <Footer />
        </>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppContent />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;

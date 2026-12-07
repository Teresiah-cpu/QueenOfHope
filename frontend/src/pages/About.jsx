
import {
    Heart,
    Eye,
    Target,
    ShieldCheck,
    Users,
    HandHeart,
    Sparkles,
    ArrowRight
} from 'lucide-react';

import './About.css';

function About() {
    const values = [
        {
            icon: <Heart size={28} strokeWidth={1.7} />,
            title: 'Compassion',
            description:
                'We lead with love, empathy and understanding, creating a safe and supportive environment for every woman.'
        },
        {
            icon: <ShieldCheck size={28} strokeWidth={1.7} />,
            title: 'Dignity and Respect',
            description:
                'We believe every woman deserves to be treated with dignity, fairness and respect.'
        },
        {
            icon: <Users size={28} strokeWidth={1.7} />,
            title: 'Unity',
            description:
                'We encourage women to support one another, build meaningful relationships and grow together.'
        },
        {
            icon: <HandHeart size={28} strokeWidth={1.7} />,
            title: 'Empowerment',
            description:
                'We promote opportunities that help women discover their potential and become agents of positive change.'
        }
    ];

    return (
        <main className="about-page">

            {/* PAGE HERO */}
            <section className="about-hero">
                <div className="about-hero-overlay"></div>

                <div className="about-hero-decoration about-hero-decoration-one"></div>
                <div className="about-hero-decoration about-hero-decoration-two"></div>

                <div className="about-hero-inner">

                    <div className="about-hero-content">
                        <span className="eyebrow">WHO WE ARE</span>

                        <h1>
                            About <span>Queen of Hope</span>
                        </h1>

                        <p>
                            A community built on hope, faith, empowerment
                            and the belief that every woman deserves a chance
                            to thrive.
                        </p>

                        <div className="about-hero-bottom">
                            <span></span>
                            <p>Hope. Dignity. Empowerment.</p>
                        </div>
                    </div>

                    <div className="about-hero-visual">
                        <div className="about-hero-orbit orbit-one"></div>
                        <div className="about-hero-orbit orbit-two"></div>

                        <div className="about-hero-gold-circle"></div>

                        <div className="about-hero-heart">
                            <Heart size={76} strokeWidth={1.2} />
                            <span>HOPE</span>
                        </div>

                        <div className="about-hero-floating-note">
                            <div className="floating-note-icon">
                                <Sparkles size={19} />
                            </div>

                            <div>
                                <strong>Every woman matters</strong>
                                <p>Every story deserves hope.</p>
                            </div>
                        </div>

                        <div className="about-hero-small-label">
                            <span></span>
                            A COMMUNITY OF HOPE
                        </div>
                    </div>

                </div>
            </section>

            {/* OUR STORY */}
            <section className="about-story section-container">

                <div className="about-story-text">
                    <span className="eyebrow">OUR STORY</span>

                    <h2>
                        Empowering Women.
                        <span> Restoring Hope.</span>
                    </h2>

                    <p>
                        Queen of Hope is an organization committed to
                        empowering women, promoting dignity and creating
                        supportive communities where women can grow,
                        rebuild and thrive.
                    </p>

                    <p>
                        We believe that every woman has value, potential
                        and a story worth hearing. Through empowerment,
                        awareness, community engagement and faith-based
                        encouragement, we seek to create opportunities
                        for positive transformation.
                    </p>

                    <p>
                        Our commitment is to walk alongside women,
                        encourage their growth and remind them that
                        their circumstances do not define their future.
                    </p>

                    <div className="about-story-highlight">
                        <Sparkles size={19} />
                        <span>Every woman has a future worth believing in.</span>
                    </div>
                </div>

                <div className="about-story-decoration">
                    <div className="story-decoration-circle story-decoration-circle-one"></div>
                    <div className="story-decoration-circle story-decoration-circle-two"></div>

                    <div className="story-icon">
                        <Heart size={65} strokeWidth={1.2} />
                    </div>

                    <span className="story-small-label">A MESSAGE OF HOPE</span>

                    <h3>Hope Begins With You</h3>

                    <p>
                        Every woman deserves to be seen, heard,
                        valued and empowered.
                    </p>

                    <div className="story-decoration-line"></div>
                </div>

            </section>

            {/* VISION AND MISSION */}
            <section className="about-purpose">

                <div className="section-container">

                    <div className="purpose-heading">
                        <span className="eyebrow">OUR DIRECTION</span>

                        <h2>
                            Guided by Purpose.
                            <span> Driven by Hope.</span>
                        </h2>

                        <p>
                            Our vision and mission shape the work we do
                            and the future we hope to create.
                        </p>
                    </div>

                    <div className="purpose-grid">

                        <div className="purpose-card">
                            <div className="purpose-card-top">
                                <div className="purpose-icon">
                                    <Eye size={30} />
                                </div>

                                <span className="purpose-number">01</span>
                            </div>

                            <span className="eyebrow">OUR VISION</span>

                            <h2>A World Where Women Thrive</h2>

                            <p>
                                To see empowered women living with dignity,
                                confidence and purpose, contributing
                                meaningfully to their families and communities.
                            </p>

                            <div className="purpose-card-line"></div>
                        </div>

                        <div className="purpose-card">
                            <div className="purpose-card-top">
                                <div className="purpose-icon">
                                    <Target size={30} />
                                </div>

                                <span className="purpose-number">02</span>
                            </div>

                            <span className="eyebrow">OUR MISSION</span>

                            <h2>Creating Opportunities for Change</h2>

                            <p>
                                To empower women through awareness,
                                mentorship, community support, personal
                                development and opportunities for growth.
                            </p>

                            <div className="purpose-card-line"></div>
                        </div>

                    </div>
                </div>

            </section>

            {/* CORE VALUES */}
            <section className="about-values section-container">

                <div className="section-heading">
                    <span className="eyebrow">WHAT GUIDES US</span>

                    <h2>Our Core Values</h2>

                    <p>
                        The principles that guide our work,
                        relationships and commitment to the community.
                    </p>

                    <div className="heading-decoration"></div>
                </div>

                <div className="values-grid">

                    {values.map((value, index) => (
                        <div className="value-card" key={value.title}>

                            <span className="value-number">
                                0{index + 1}
                            </span>

                            <div className="value-icon">
                                {value.icon}
                            </div>

                            <h3>{value.title}</h3>

                            <p>{value.description}</p>

                            <div className="value-card-accent"></div>

                        </div>
                    ))}

                </div>

            </section>

            {/* CALL TO ACTION */}
            <section className="about-cta">

                <div className="about-cta-decoration about-cta-decoration-one"></div>
                <div className="about-cta-decoration about-cta-decoration-two"></div>

                <div className="section-container about-cta-content">
                    <span className="eyebrow">BE PART OF THE JOURNEY</span>

                    <h2>
                        Together, We Can
                        <span> Restore Hope.</span>
                    </h2>

                    <p>
                        Join us in building a community where women
                        are supported, empowered and given opportunities
                        to thrive.
                    </p>

                    <div className="about-cta-buttons">
                        <a href="/join" className="button-gold">
                            Become a Member
                            <ArrowRight size={17} />
                        </a>

                        <a href="/contact" className="button-outline">
                            Contact Us
                        </a>
                    </div>
                </div>

            </section>

        </main>
    );
}

export default About;

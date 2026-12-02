
import { Heart, Eye, Target, ShieldCheck, Users, HandHeart } from 'lucide-react';

import './About.css';

function About() {
    const values = [
        {
            icon: <Heart size={28} />,
            title: 'Compassion',
            description:
                'We lead with love, empathy and understanding, creating a safe and supportive environment for every woman.'
        },
        {
            icon: <ShieldCheck size={28} />,
            title: 'Dignity and Respect',
            description:
                'We believe every woman deserves to be treated with dignity, fairness and respect.'
        },
        {
            icon: <Users size={28} />,
            title: 'Unity',
            description:
                'We encourage women to support one another, build meaningful relationships and grow together.'
        },
        {
            icon: <HandHeart size={28} />,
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

                <div className="about-hero-content">
                    <span className="eyebrow">WHO WE ARE</span>

                    <h1>About Queen of Hope</h1>

                    <p>
                        A community built on hope, faith, empowerment
                        and the belief that every woman deserves a chance
                        to thrive.
                    </p>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="about-story section-container">

                <div className="about-story-text">
                    <span className="eyebrow">OUR STORY</span>

                    <h2>Empowering Women. Restoring Hope.</h2>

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
                </div>

                <div className="about-story-decoration">
                    <div className="story-icon">
                        <Heart size={65} strokeWidth={1.2} />
                    </div>

                    <h3>Hope Begins With You</h3>

                    <p>
                        Every woman deserves to be seen, heard,
                        valued and empowered.
                    </p>
                </div>

            </section>

            {/* VISION AND MISSION */}
            <section className="about-purpose">

                <div className="section-container purpose-grid">

                    <div className="purpose-card">
                        <div className="purpose-icon">
                            <Eye size={30} />
                        </div>

                        <span className="eyebrow">OUR VISION</span>

                        <h2>A World Where Women Thrive</h2>

                        <p>
                            To see empowered women living with dignity,
                            confidence and purpose, contributing
                            meaningfully to their families and communities.
                        </p>
                    </div>

                    <div className="purpose-card">
                        <div className="purpose-icon">
                            <Target size={30} />
                        </div>

                        <span className="eyebrow">OUR MISSION</span>

                        <h2>Creating Opportunities for Change</h2>

                        <p>
                            To empower women through awareness,
                            mentorship, community support, personal
                            development and opportunities for growth.
                        </p>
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
                </div>

                <div className="values-grid">

                    {values.map((value, index) => (
                        <div className="value-card" key={index}>

                            <div className="value-icon">
                                {value.icon}
                            </div>

                            <h3>{value.title}</h3>

                            <p>{value.description}</p>

                        </div>
                    ))}

                </div>

            </section>

            {/* CALL TO ACTION */}
            <section className="about-cta">

                <div className="section-container">
                    <span className="eyebrow">BE PART OF THE JOURNEY</span>

                    <h2>Together, We Can Restore Hope</h2>

                    <p>
                        Join us in building a community where women
                        are supported, empowered and given opportunities
                        to thrive.
                    </p>

                    <div className="about-cta-buttons">
                        <a href="/join" className="button-gold">
                            Become a Member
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

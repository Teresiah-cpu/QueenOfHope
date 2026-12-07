
import {
    HeartHandshake,
    ShieldCheck,
    Users,
    BriefcaseBusiness,
    HandHeart,
    BookOpen,
    ArrowRight,
    Heart,
    Sparkles
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Programs.css';

function Programs() {
    const programs = [
        {
            icon: <HeartHandshake size={30} />,
            number: '01',
            title: 'Women Empowerment',
            description:
                'Creating opportunities for women to discover their strengths, build confidence, understand their rights and participate actively in society.'
        },
        {
            icon: <ShieldCheck size={30} />,
            number: '02',
            title: 'GBV Awareness and Prevention',
            description:
                'Promoting awareness about gender-based violence, encouraging prevention, supporting survivors and advocating for safe communities.'
        },
        {
            icon: <Users size={30} />,
            number: '03',
            title: 'Mentorship and Personal Development',
            description:
                'Encouraging personal growth through mentorship, life skills, leadership development and supportive relationships.'
        },
        {
            icon: <BriefcaseBusiness size={30} />,
            number: '04',
            title: 'Economic Empowerment',
            description:
                'Promoting financial awareness, entrepreneurship, skills development and opportunities for women to improve their livelihoods.'
        },
        {
            icon: <HandHeart size={30} />,
            number: '05',
            title: 'Community Outreach',
            description:
                'Building stronger communities through awareness campaigns, engagement, support initiatives and meaningful partnerships.'
        },
        {
            icon: <BookOpen size={30} />,
            number: '06',
            title: 'Faith and Spiritual Growth',
            description:
                'Providing opportunities for prayer, biblical encouragement, fellowship and spiritual development.'
        }
    ];

    return (
        <main className="programs-page">

            {/* HERO */}
            <section className="programs-hero">
                <div className="programs-hero-container">

                    <div className="programs-hero-content">
                        <span className="eyebrow">WHAT WE DO</span>

                        <h1>
                            Creating Change.
                            <span> Inspiring Hope.</span>
                        </h1>

                        <p>
                            Discover the programs through which we empower
                            women, strengthen communities, promote dignity
                            and create opportunities for lasting transformation.
                        </p>

                        <div className="programs-hero-actions">
                            <Link to="/contact" className="button-gold">
                                Explore Our Work
                                <ArrowRight size={17} />
                            </Link>

                            <span className="programs-hero-note">
                                <Heart size={15} />
                                Every woman deserves an opportunity to thrive.
                            </span>
                        </div>
                    </div>

                    <div className="programs-hero-visual">

                        <div className="programs-hero-orbit orbit-one"></div>
                        <div className="programs-hero-orbit orbit-two"></div>
                        <div className="programs-hero-glow"></div>

                        <div className="programs-hero-art">

                            <div className="programs-art-backdrop"></div>

                            <div className="programs-art-person person-one">
                                <div className="programs-person-head"></div>
                                <div className="programs-person-hair"></div>
                                <div className="programs-person-body"></div>
                            </div>

                            <div className="programs-art-person person-two">
                                <div className="programs-person-head"></div>
                                <div className="programs-person-hair"></div>
                                <div className="programs-person-body"></div>
                            </div>

                            <div className="programs-art-person person-three">
                                <div className="programs-person-head"></div>
                                <div className="programs-person-hair"></div>
                                <div className="programs-person-body"></div>
                            </div>

                            <div className="programs-art-sparkle sparkle-one">
                                <Sparkles size={22} />
                            </div>

                            <div className="programs-art-sparkle sparkle-two">
                                <Heart size={20} />
                            </div>

                        </div>

                        <div className="programs-floating-card programs-card-top">
                            <div className="programs-floating-icon">
                                <HeartHandshake size={21} />
                            </div>
                            <div>
                                <strong>Growing Together</strong>
                                <small>Building stronger futures</small>
                            </div>
                        </div>

                        <div className="programs-floating-card programs-card-bottom">
                            <Heart size={17} />
                            <span>Empowerment • Hope • Change</span>
                        </div>

                        <span className="programs-hero-caption">
                            Together, we make a difference.
                        </span>

                    </div>

                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="programs-intro section-container">

                <span className="eyebrow">OUR APPROACH</span>

                <h2>
                    Empowering Women
                    <span> Through Action</span>
                </h2>

                <p>
                    At Queen of Hope, we believe lasting transformation
                    happens when women have access to support,
                    information, opportunities and a community
                    that believes in their potential.
                </p>

                <p>
                    Our programs are designed to encourage growth,
                    promote dignity, strengthen communities and
                    create pathways towards a better future.
                </p>

                <div className="programs-intro-divider">
                    <span></span>
                    <Heart size={17} />
                    <span></span>
                </div>

            </section>

            {/* PROGRAM CARDS */}
            <section className="programs-list" id="our-programs">

                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">OUR INITIATIVES</span>

                        <h2>Areas of Impact</h2>

                        <p>
                            Explore the different areas through which
                            we work towards positive change.
                        </p>
                    </div>

                    <div className="programs-grid">

                        {programs.map((program) => (
                            <article
                                className="program-card"
                                key={program.number}
                            >

                                <div className="program-card-top">
                                    <div className="program-icon">
                                        {program.icon}
                                    </div>

                                    <span className="program-number">
                                        {program.number}
                                    </span>
                                </div>

                                <h3>{program.title}</h3>

                                <p>{program.description}</p>

                                <Link
                                    to="/contact"
                                    className="program-link"
                                >
                                    Learn More
                                    <ArrowRight size={16} />
                                </Link>

                            </article>
                        ))}

                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="programs-cta">

                <div className="section-container">

                    <span className="eyebrow">MAKE A DIFFERENCE</span>

                    <h2>Be Part of the Change</h2>

                    <p>
                        Your time, skills, support and involvement
                        can help us create meaningful opportunities
                        for women and communities.
                    </p>

                    <div className="programs-cta-actions">

                        <Link to="/volunteer" className="button-gold">
                            Volunteer With Us
                            <ArrowRight size={16} />
                        </Link>

                        <Link to="/donate" className="button-outline">
                            Support Our Work
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Programs;


import {
    HeartHandshake,
    ShieldCheck,
    Users,
    BriefcaseBusiness,
    HandHeart,
    BookOpen,
    ArrowRight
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
                <div className="programs-hero-content">
                    <span className="eyebrow">WHAT WE DO</span>

                    <h1>Our Programs</h1>

                    <p>
                        Creating opportunities, building confidence
                        and restoring hope through meaningful
                        programs that transform lives.
                    </p>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="programs-intro section-container">

                <span className="eyebrow">OUR APPROACH</span>

                <h2>Empowering Women Through Action</h2>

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

            </section>

            {/* PROGRAM CARDS */}
            <section className="programs-list">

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

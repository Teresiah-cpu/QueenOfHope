
import { useEffect, useState } from 'react';

import {
    BookOpen,
    Heart,
    ArrowRight,
    Sparkles,
    Cross
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Devotionals.css';

function Devotionals() {
    const [devotionals, setDevotionals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDevotionals = async () => {
            try {
                const response = await fetch(
                    'https://queen-of-hope-backend.onrender.com/api/devotionals/'
                );

                if (!response.ok) {
                    throw new Error('Unable to load devotionals.');
                }

                const data = await response.json();

                setDevotionals(data);
            } catch (err) {
                setError(
                    'We could not load the devotionals. Please try again later.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDevotionals();
    }, []);

    return (
        <main className="devotionals-page">

            {/* HERO SECTION */}
            <section className="devotionals-hero">
                <div className="devotionals-hero-content">
                    <span className="eyebrow">
                        FAITH • HOPE • ENCOURAGEMENT
                    </span>

                    <h1>
                        Nourish Your Spirit,
                        <span> Renew Your Hope.</span>
                    </h1>

                    <p>
                        Words of faith and encouragement to strengthen
                        your spirit, renew your hope and remind you
                        of the value within you.
                    </p>

                    <a href="#devotional-messages" className="button-gold">
                        Explore Devotionals
                        <ArrowRight size={17} />
                    </a>

                    <div className="devotionals-hero-note">
                        <Heart size={16} />
                        <span>A little encouragement for your journey</span>
                    </div>
                </div>

                <div className="devotionals-hero-visual">
                    <div className="devotional-orbit"></div>

                    <div className="devotional-sunlight"></div>

                    <div className="devotional-bible">
                        <div className="bible-page bible-page-left">
                            <span className="bible-lines"></span>
                            <span className="bible-lines"></span>
                            <span className="bible-lines"></span>
                            <span className="bible-lines short"></span>
                        </div>

                        <div className="bible-page bible-page-right">
                            <BookOpen size={35} />
                            <span className="bible-verse">
                                Words of Life
                            </span>
                            <span className="bible-lines"></span>
                            <span className="bible-lines"></span>
                            <span className="bible-lines short"></span>
                        </div>
                    </div>

                    <div className="devotional-floating-card">
                        <Sparkles size={18} />
                        <span>Grace for Today</span>
                    </div>

                    <div className="devotional-cross">
                        <Cross size={30} />
                    </div>

                    <div className="devotional-hero-caption">
                        <Heart size={17} />
                        <span>Faith makes room for hope</span>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="devotionals-intro section-container">
                <BookOpen size={38} />

                <span className="eyebrow">GROWING IN FAITH</span>

                <h2>A Moment to Reflect and Be Encouraged</h2>

                <p>
                    Life brings different seasons, some filled with
                    joy and others with challenges. Through God's
                    Word, we find encouragement, wisdom and hope
                    to keep moving forward.
                </p>

                <div className="devotional-intro-divider">
                    <span></span>
                    <Heart size={15} />
                    <span></span>
                </div>
            </section>

            {/* DEVOTIONAL LIST */}
            <section className="devotional-list" id="devotional-messages">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">WORDS OF HOPE</span>

                        <h2>Encouragement for Your Journey</h2>

                        <p>
                            Take a moment to reflect on these
                            messages and the scriptures that inspire them.
                        </p>
                    </div>

                    <div className="devotionals-grid">

                        {loading && (
                            <p>
                                Loading devotionals...
                            </p>
                        )}

                        {!loading && error && (
                            <p>
                                {error}
                            </p>
                        )}

                        {!loading && !error && devotionals.length === 0 && (
                            <p>
                                No devotionals are available at the moment.
                                Please check back soon.
                            </p>
                        )}

                        {!loading && !error && devotionals.map((devotional) => (
                            <article
                                className="devotional-card"
                                key={devotional.id}
                            >
                                <div className="devotional-icon">
                                    <Heart size={24} />
                                </div>

                                <span className="devotional-category">
                                    {devotional.category}
                                </span>

                                <h3>{devotional.title}</h3>

                                <p className="devotional-scripture">
                                    {devotional.scripture}
                                </p>

                                <p className="devotional-message">
                                    {devotional.message}
                                </p>

                                <div className="devotional-footer">
                                    <BookOpen size={17} />
                                    <span>Reflect on God's Word</span>
                                </div>
                            </article>
                        ))}

                    </div>

                </div>
            </section>

            {/* REFLECTION SECTION */}
            <section className="devotional-reflection section-container">
                <div className="reflection-content">
                    <span className="eyebrow">A REMINDER FOR YOU</span>

                    <h2>Your Story Is Still Being Written</h2>

                    <p>
                        Whatever season you are walking through,
                        never lose sight of hope. Your life has value,
                        your voice matters and your future still holds
                        possibilities.
                    </p>

                    <Link to="/get-help" className="button-royal">
                        Find Support
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="devotionals-cta">
                <div className="section-container">
                    <span className="eyebrow">LET US GROW TOGETHER</span>

                    <h2>Faith Grows Stronger in Community</h2>

                    <p>
                        Connect with Queen of Hope and become part
                        of a community that encourages, supports
                        and uplifts one another.
                    </p>

                    <Link to="/join" className="button-gold">
                        Join Our Community
                    </Link>
                </div>
            </section>

        </main>
    );
}

export default Devotionals;

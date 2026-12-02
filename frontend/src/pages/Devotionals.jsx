import { BookOpen, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import './Devotionals.css';

function Devotionals() {
    const devotionals = [
        {
            id: 1,
            title: 'You Are Far Above Rubies',
            scripture: 'Proverbs 31:10',
            message:
                'Your worth is not determined by your circumstances, past mistakes or the opinions of others. You are valuable, worthy of dignity and deserving of love.',
            category: 'Identity and Worth'
        },
        {
            id: 2,
            title: 'It Is Not the End',
            scripture: 'Isaiah 43:19',
            message:
                'Even when life feels difficult, remember that your current season does not define your entire story. God can bring new beginnings and hope.',
            category: 'Hope and Restoration'
        },
        {
            id: 3,
            title: 'Strength for Today',
            scripture: 'Philippians 4:13',
            message:
                'You do not have to face every challenge alone. Take each day one step at a time, trusting God for strength, wisdom and courage.',
            category: 'Faith and Strength'
        }
    ];

    return (
        <main className="devotionals-page">

            <section className="devotionals-hero">
                <div className="devotionals-hero-content">
                    <span className="eyebrow">FAITH • HOPE • ENCOURAGEMENT</span>

                    <h1>Devotionals</h1>

                    <p>
                        Words of faith and encouragement to strengthen
                        your spirit, renew your hope and remind you
                        of the value within you.
                    </p>
                </div>
            </section>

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
            </section>

            <section className="devotional-list">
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
                        {devotionals.map((devotional) => (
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